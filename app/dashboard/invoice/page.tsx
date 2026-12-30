
"use client";

import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import Link from "next/link";
import jsPDF from "jspdf";
import {
  ArrowLeft,
  Download,
  FileText,
  Plus,
  Trash2,
  Calculator,
  CheckCircle2,
  Upload,
  Building2,
  UserRound,
  History,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

type InvoiceItem = {
  id: number;
  description: string;
  quantity: number;
  unit: string;
  price: number;
};

const currencies = {
  INR: { symbol: "₹", locale: "en-IN" },
  USD: { symbol: "$", locale: "en-US" },
  EUR: { symbol: "€", locale: "de-DE" },
  GBP: { symbol: "£", locale: "en-GB" },
};

type Currency = keyof typeof currencies;
type InvoiceStatus = "Paid" | "Unpaid";

type InvoiceData = {
  _id: string;
  business: string;
  businessEmail: string;
  businessAddress: string;
  customer: string;
  email: string;
  customerAddress: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  currency: Currency;
  status: InvoiceStatus;
  items: InvoiceItem[];
  tax: number;
  discount: number;
  notes: string;
  paymentInstructions: string;
  logo: string | null;
  logoFormat: "PNG" | "JPEG";
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
  createdAt?: string;
};

type InvoiceFormData = Omit<InvoiceData, "_id" | "createdAt">;

const inputClass =
  "w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] px-3 py-2.5 text-sm outline-none transition focus:border-[#315BE8] focus:ring-2 focus:ring-[#315BE8]/10";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#55564F]";

function downloadInvoicePDF(invoice: InvoiceFormData | InvoiceData) {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const left = 15;
  const right = pageWidth - 15;

  const money = (amount: number) =>
    `${invoice.currency} ${amount.toFixed(2)}`;

  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const discountAmount = (subtotal * invoice.discount) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * invoice.tax) / 100;
  const total = taxableAmount + taxAmount;

  pdf.setFillColor(49, 91, 232);
  pdf.rect(0, 0, pageWidth, 48, "F");
  pdf.setTextColor(255, 255, 255);

  if (invoice.logo) {
    try {
      pdf.addImage(invoice.logo, invoice.logoFormat, 15, 9, 27, 27);
    } catch {
      console.warn("Logo could not be added to PDF.");
    }
  }

  const titleX = invoice.logo ? 49 : 15;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(23);
  pdf.text("INVOICE", titleX, 20);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.text(`Invoice No: ${invoice.invoiceNumber}`, titleX, 29);
  pdf.text(`Date: ${invoice.date || "-"}`, titleX, 36);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.text(invoice.status.toUpperCase(), right, 20, {
    align: "right",
  });

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.text(`Due: ${invoice.dueDate || "Not specified"}`, right, 29, {
    align: "right",
  });

  let y = 64;

  pdf.setTextColor(49, 91, 232);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  pdf.text("FROM", left, y);
  pdf.text("BILL TO", 110, y);

  y += 9;

  pdf.setTextColor(35, 35, 35);
  pdf.setFontSize(12);
  pdf.text(invoice.business, left, y);
  pdf.text(invoice.customer, 110, y);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);

  const addTextLines = (
    value: string,
    x: number,
    startY: number,
    maxWidth: number
  ) => {
    if (!value?.trim()) return startY;

    const lines = pdf.splitTextToSize(value, maxWidth);

    lines.forEach((line: string) => {
      pdf.text(line, x, startY);
      startY += 5;
    });

    return startY;
  };

  const businessY = addTextLines(
    invoice.businessAddress,
    left,
    y + 8,
    80
  );

  const businessEnd = addTextLines(
    invoice.businessEmail,
    left,
    businessY,
    80
  );

  const customerY = addTextLines(
    invoice.email,
    110,
    y + 8,
    80
  );

  const customerEnd = addTextLines(
    invoice.customerAddress,
    110,
    customerY,
    80
  );

  y = Math.max(businessEnd, customerEnd) + 12;

  const drawTableHeader = (position: number) => {
    pdf.setFillColor(243, 242, 236);
    pdf.rect(left, position - 6, 180, 12, "F");

    pdf.setTextColor(55, 55, 55);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);

    pdf.text("DESCRIPTION", left + 3, position + 1);
    pdf.text("QTY / UNIT", 111, position + 1, { align: "right" });
    pdf.text("PRICE", 147, position + 1, { align: "right" });
    pdf.text("AMOUNT", right - 3, position + 1, {
      align: "right",
    });
  };

  drawTableHeader(y);
  y += 17;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);

  invoice.items.forEach((item) => {
    if (y > pageHeight - 45) {
      pdf.addPage();
      y = 25;
      drawTableHeader(y);
      y += 17;
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9);
    }

    pdf.setTextColor(40, 40, 40);

    const lines = pdf.splitTextToSize(item.description, 85);

    pdf.text(lines, left + 3, y);
    pdf.text(
      `${item.quantity} ${item.unit || ""}`.trim(),
      111,
      y,
      { align: "right" }
    );
    pdf.text(money(item.price), 147, y, { align: "right" });
    pdf.text(money(item.quantity * item.price), right - 3, y, {
      align: "right",
    });

    y += Math.max(12, lines.length * 5 + 5);
  });

  y += 8;

  if (y > pageHeight - 95) {
    pdf.addPage();
    y = 30;
  }

  pdf.setDrawColor(220, 220, 220);
  pdf.line(110, y, right, y);
  y += 11;

  pdf.setFontSize(9);
  pdf.setTextColor(100, 100, 100);

  pdf.text("Subtotal", 115, y);
  pdf.text(money(subtotal), right - 3, y, { align: "right" });

  y += 9;
  pdf.text(`Discount (${invoice.discount}%)`, 115, y);
  pdf.text(`-${money(discountAmount)}`, right - 3, y, {
    align: "right",
  });

  y += 9;
  pdf.text(`Tax (${invoice.tax}%)`, 115, y);
  pdf.text(money(taxAmount), right - 3, y, { align: "right" });

  y += 5;

  pdf.setFillColor(49, 91, 232);
  pdf.roundedRect(110, y, 85, 17, 2, 2, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(11);

  pdf.text("TOTAL", 115, y + 11);
  pdf.text(money(total), right - 3, y + 11, {
    align: "right",
  });

  y += 29;

  if (invoice.notes?.trim() || invoice.paymentInstructions?.trim()) {
    if (y > pageHeight - 55) {
      pdf.addPage();
      y = 30;
    }

    if (invoice.notes?.trim()) {
      pdf.setTextColor(49, 91, 232);
      pdf.setFontSize(9);
      pdf.setFont("helvetica", "bold");
      pdf.text("NOTES", left, y);

      y += 7;
      pdf.setTextColor(75, 75, 75);
      pdf.setFont("helvetica", "normal");

      const lines = pdf.splitTextToSize(invoice.notes, 175);
      pdf.text(lines, left, y);
      y += lines.length * 5 + 8;
    }

    if (invoice.paymentInstructions?.trim()) {
      if (y > pageHeight - 40) {
        pdf.addPage();
        y = 30;
      }

      pdf.setTextColor(49, 91, 232);
      pdf.setFont("helvetica", "bold");
      pdf.text("PAYMENT INSTRUCTIONS", left, y);

      y += 7;
      pdf.setTextColor(75, 75, 75);
      pdf.setFont("helvetica", "normal");

      const lines = pdf.splitTextToSize(
        invoice.paymentInstructions,
        175
      );
      pdf.text(lines, left, y);
    }
  }

  const pages = pdf.getNumberOfPages();

  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page);
    pdf.setFontSize(8);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(140, 140, 140);
    pdf.text(
      `Generated with Quickey  |  Page ${page} of ${pages}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: "center" }
    );
  }

  pdf.save(`${invoice.invoiceNumber || "invoice"}.pdf`);
}

export default function InvoicePage() {
  const [business, setBusiness] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");

  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [date, setDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [currency, setCurrency] = useState<Currency>("INR");
  const [status, setStatus] = useState<InvoiceStatus>("Unpaid");
  const [tax, setTax] = useState(18);
  const [discount, setDiscount] = useState(0);

  const [notes, setNotes] = useState("Thank you for your business!");
  const [paymentInstructions, setPaymentInstructions] = useState("");

  const [logo, setLogo] = useState<string | null>(null);
  const [logoFormat, setLogoFormat] = useState<"PNG" | "JPEG">("PNG");

  const [generated, setGenerated] = useState(false);

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: 1,
      description: "Website Development",
      quantity: 1,
      unit: "hours",
      price: 10000,
    },
  ]);

  const [invoices, setInvoices] = useState<InvoiceData[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    setDate(new Date().toISOString().split("T")[0]);
  }, []);

  const formatMoney = (amount: number) => {
    const formatted = new Intl.NumberFormat(currencies[currency].locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

    return `${currencies[currency].symbol}${formatted}`;
  };

  const subtotal = items.reduce(
    (sum, item) =>
      sum + (Number(item.quantity) || 0) * (Number(item.price) || 0),
    0
  );

  const discountAmount = (subtotal * discount) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * tax) / 100;
  const total = taxableAmount + taxAmount;

  const fetchInvoices = useCallback(async () => {
    try {
      setLoadingHistory(true);
      setError("");

      const response = await fetch("/api/invoices", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load invoice history.");
      }

      setInvoices(data.invoices || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load invoices."
      );
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  const fetchBusinessProfile = useCallback(async () => {
    try {
      setLoadingProfile(true);

      const response = await fetch("/api/business-profile", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load business profile.");
      }

      if (data.profile) {
        setBusiness(data.profile.businessName || "");
        setBusinessEmail(data.profile.businessEmail || "");
        setBusinessAddress(data.profile.businessAddress || "");
      }
    } catch (err) {
      console.error("Business profile fetch error:", err);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  useEffect(() => {
    fetchInvoices();
    fetchBusinessProfile();
  }, [fetchInvoices, fetchBusinessProfile]);

  const updateItem = (
    id: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
    setGenerated(false);
  };

  const addItem = () => {
    setItems((current) => [
      ...current,
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        unit: "pcs",
        price: 0,
      },
    ]);
    setGenerated(false);
  };

  const removeItem = (id: number) => {
    if (items.length === 1) return;

    setItems((current) => current.filter((item) => item.id !== id));
    setGenerated(false);
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      alert("Please upload a PNG or JPG logo.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Logo must be smaller than 2 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setLogo(reader.result as string);
      setLogoFormat(file.type === "image/png" ? "PNG" : "JPEG");
      setGenerated(false);
    };

    reader.readAsDataURL(file);
  };

  const getFormData = (): InvoiceFormData => ({
    business,
    businessEmail,
    businessAddress,
    customer,
    email,
    customerAddress,
    invoiceNumber,
    date,
    dueDate,
    currency,
    status,
    items,
    tax,
    discount,
    notes,
    paymentInstructions,
    logo,
    logoFormat,
    subtotal,
    discountAmount,
    taxAmount,
    total,
  });

  const validateInvoice = () => {
    if (!business.trim() || !customer.trim()) {
      return "Please enter your business and customer names.";
    }

    if (!invoiceNumber.trim()) {
      return "Please enter an invoice number.";
    }

    if (!date) {
      return "Please select an invoice date.";
    }

    if (items.some((item) => !item.description.trim())) {
      return "Please enter a description for every item.";
    }

    if (
      items.some(
        (item) =>
          !Number.isFinite(Number(item.quantity)) ||
          !Number.isFinite(Number(item.price)) ||
          Number(item.quantity) <= 0 ||
          Number(item.price) < 0 ||
          !item.unit.trim()
      )
    ) {
      return "Please enter valid quantity, unit and price for every item.";
    }

    return "";
  };

  const saveInvoice = async () => {
    const validationError = validateInvoice();

    if (validationError) {
      alert(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const invoiceResponse = await fetch("/api/invoices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(getFormData()),
      });

      const invoiceData = await invoiceResponse.json();

      if (!invoiceResponse.ok) {
        throw new Error(invoiceData.error || "Could not save invoice.");
      }

      let profileSaved = true;

      try {
        const profileResponse = await fetch("/api/business-profile", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            businessName: business,
            businessEmail,
            businessAddress,
          }),
        });

        const profileData = await profileResponse.json();

        if (!profileResponse.ok) {
          profileSaved = false;
          console.error(
            "Business profile update failed:",
            profileData.error
          );
        }
      } catch (profileError) {
        profileSaved = false;
        console.error("Business profile update error:", profileError);
      }

      setSuccess(
        profileSaved
          ? "Invoice saved! Business profile updated successfully."
          : "Invoice saved, but business profile could not be updated."
      );

      await fetchInvoices();

      downloadInvoicePDF(getFormData());
      setGenerated(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save invoice."
      );
    } finally {
      setSaving(false);
    }
  };

  const downloadCurrentInvoice = () => {
    const validationError = validateInvoice();

    if (validationError) {
      alert(validationError);
      return;
    }

    downloadInvoicePDF(getFormData());
    setGenerated(true);
  };

  const deleteInvoice = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this invoice?")) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const response = await fetch("/api/invoices", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not delete invoice.");
      }

      setInvoices((current) =>
        current.filter((invoice) => invoice._id !== id)
      );

      setSuccess("Invoice deleted successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete invoice."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const downloadSavedInvoice = (invoice: InvoiceData) => {
    downloadInvoicePDF({
      ...invoice,
      items: invoice.items.map((item) => ({
        ...item,
        unit: item.unit || "pcs",
      })),
    });
  };

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#242522]">
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#E5E2D9] bg-[#F8F7F2]/95 px-5 backdrop-blur md:px-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-xs font-semibold text-[#77766F] transition hover:text-[#315BE8]"
        >
          <ArrowLeft size={15} />
          Dashboard
        </Link>

        <div className="flex items-center gap-2 text-sm font-bold">
          <FileText size={17} className="text-[#315BE8]" />
          Invoice Generator
        </div>
      </header>

      <div className="mx-auto max-w-[1120px] px-4 py-7 md:px-7">
        <div className="mb-7">
          <p className="mb-1.5 text-[10px] font-bold tracking-[0.16em] text-[#315BE8]">
            BUSINESS TOOLS / 01
          </p>

          <h1 className="text-3xl font-extrabold tracking-[-0.045em] md:text-4xl">
            Create an invoice.
          </h1>

          <p className="mt-1.5 text-sm text-[#77766F]">
            Create professional invoices, save them and download PDFs.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-xs font-medium text-green-700">
            {success}
          </div>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-[1fr_290px]">
          <div className="space-y-4">
            <section className="rounded-xl border border-[#E5E2D9] bg-white p-4 md:p-5">
              <div className="mb-4 flex items-center gap-2">
                <Building2 size={17} className="text-[#315BE8]" />
                <div>
                  <h2 className="text-sm font-bold">Business details</h2>
                  <p className="text-[11px] text-[#88877F]">
                    {loadingProfile
                      ? "Loading your saved business information..."
                      : "Your company information · Automatically saved for future invoices"}
                  </p>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#D9D7CE] bg-[#F8F7F2]">
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logo}
                      alt="Business logo"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Building2 size={21} className="text-[#A5A399]" />
                  )}
                </div>

                <div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E5E2D9] px-3 py-2 text-xs font-semibold hover:bg-[#F8F7F2]">
                    <Upload size={14} />
                    Upload logo
                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>

                  <p className="mt-1 text-[10px] text-[#99978E]">
                    PNG or JPG · Maximum 2 MB
                  </p>
                </div>

                {logo && (
                  <button
                    onClick={() => setLogo(null)}
                    className="text-xs font-semibold text-red-500"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Business name *</label>
                  <input
                    value={business}
                    onChange={(e) => {
                      setBusiness(e.target.value);
                      setGenerated(false);
                    }}
                    placeholder="Creative Studio"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Business email</label>
                  <input
                    type="email"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="hello@company.com"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Business address</label>
                  <textarea
                    value={businessAddress}
                    onChange={(e) => setBusinessAddress(e.target.value)}
                    placeholder="Business address"
                    rows={2}
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#E5E2D9] bg-white p-4 md:p-5">
              <div className="mb-4 flex items-center gap-2">
                <UserRound size={17} className="text-[#315BE8]" />
                <div>
                  <h2 className="text-sm font-bold">Customer & invoice</h2>
                  <p className="text-[11px] text-[#88877F]">
                    Billing and invoice information
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Customer name *</label>
                  <input
                    value={customer}
                    onChange={(e) => {
                      setCustomer(e.target.value);
                      setGenerated(false);
                    }}
                    placeholder="Customer name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Customer email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="customer@example.com"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Customer address</label>
                  <textarea
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Customer billing address"
                    rows={2}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Invoice number</label>
                  <input
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => {
                      setCurrency(e.target.value as Currency);
                      setGenerated(false);
                    }}
                    className={inputClass}
                  >
                    <option value="INR">INR - Indian Rupee</option>
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Invoice date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Due date</label>
                  <input
                    type="date"
                    value={dueDate}
                    min={date || undefined}
                    onChange={(e) => setDueDate(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Payment status</label>
                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as InvoiceStatus)
                    }
                    className={inputClass}
                  >
                    <option value="Unpaid">Unpaid</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#E5E2D9] bg-white p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold">Items & services</h2>
                  <p className="text-[11px] text-[#88877F]">
                    Add products or services with any measurement unit
                  </p>
                </div>

                <button
                  onClick={addItem}
                  className="flex items-center gap-1.5 rounded-lg bg-[#315BE8] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#2449C5]"
                >
                  <Plus size={14} />
                  Add item
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#E8E6DE] bg-[#FAF9F6] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-wider text-[#88877F]">
                        ITEM {String(index + 1).padStart(2, "0")}
                      </span>

                      <button
                        onClick={() => removeItem(item.id)}
                        disabled={items.length === 1}
                        className="text-[#99978E] transition hover:text-red-500 disabled:opacity-30"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <input
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, "description", e.target.value)
                      }
                      placeholder="Product or service description"
                      className={`${inputClass} mb-2 bg-white`}
                    />

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      <div>
                        <label className={labelClass}>Quantity</label>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(
                              item.id,
                              "quantity",
                              e.target.value === ""
                                ? 0
                                : Number(e.target.value)
                            )
                          }
                          className={`${inputClass} bg-white`}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Unit</label>
                        <input
                          type="text"
                          list={`units-${item.id}`}
                          value={item.unit}
                          onChange={(e) =>
                            updateItem(item.id, "unit", e.target.value)
                          }
                          placeholder="kg, litre, pcs..."
                          className={`${inputClass} bg-white`}
                        />

                        <datalist id={`units-${item.id}`}>
                          <option value="pcs" />
                          <option value="kg" />
                          <option value="gram" />
                          <option value="litre" />
                          <option value="ml" />
                          <option value="meter" />
                          <option value="feet" />
                          <option value="hours" />
                          <option value="days" />
                          <option value="box" />
                          <option value="pack" />
                          <option value="set" />
                          <option value="dozen" />
                          <option value="ton" />
                          <option value="sq.ft" />
                        </datalist>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <label className={labelClass}>Price per unit</label>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={item.price}
                          onChange={(e) =>
                            updateItem(
                              item.id,
                              "price",
                              e.target.value === ""
                                ? 0
                                : Number(e.target.value)
                            )
                          }
                          className={`${inputClass} bg-white`}
                        />
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-[#88877F]">
                        {item.quantity} {item.unit || "unit"} ×{" "}
                        {formatMoney(item.price)}
                      </span>

                      <span className="font-bold">
                        Amount:{" "}
                        {formatMoney(
                          (Number(item.quantity) || 0) *
                            (Number(item.price) || 0)
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[#E5E2D9] bg-white p-4 md:p-5">
              <h2 className="mb-3 text-sm font-bold">
                Notes & payment instructions
              </h2>

              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Invoice notes</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Thank you for your business!"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Payment instructions
                  </label>
                  <textarea
                    rows={2}
                    value={paymentInstructions}
                    onChange={(e) =>
                      setPaymentInstructions(e.target.value)
                    }
                    placeholder="Bank details, UPI ID or payment terms..."
                    className={inputClass}
                  />
                </div>
              </div>
            </section>
          </div>

          <aside className="sticky top-[72px] h-fit rounded-xl border border-[#E5E2D9] bg-white p-4 md:p-5">
            <div className="flex items-center gap-2">
              <Calculator size={17} className="text-[#315BE8]" />
              <h2 className="text-sm font-bold">Invoice summary</h2>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass}>Tax (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={tax}
                  onChange={(e) => {
                    setTax(
                      Math.min(100, Math.max(0, Number(e.target.value)))
                    );
                    setGenerated(false);
                  }}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Discount (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={discount}
                  onChange={(e) => {
                    setDiscount(
                      Math.min(100, Math.max(0, Number(e.target.value)))
                    );
                    setGenerated(false);
                  }}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-[#EAE8E0] pt-4 text-xs">
              <div className="flex justify-between text-[#77766F]">
                <span>Subtotal</span>
                <span>{formatMoney(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#77766F]">
                <span>Discount ({discount}%)</span>
                <span>-{formatMoney(discountAmount)}</span>
              </div>

              <div className="flex justify-between text-[#77766F]">
                <span>Tax ({tax}%)</span>
                <span>{formatMoney(taxAmount)}</span>
              </div>

              <div className="flex items-center justify-between border-t border-[#EAE8E0] pt-3 text-base font-extrabold">
                <span>Total</span>
                <span className="text-[#315BE8]">
                  {formatMoney(total)}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-[#F5F4EF] p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#77766F]">Payment status</span>
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                    status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {status}
                </span>
              </div>
            </div>

            <button
              onClick={saveInvoice}
              disabled={saving || loadingProfile || !date}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#315BE8] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#2449C5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <LoaderCircle size={15} className="animate-spin" />
              ) : (
                <CheckCircle2 size={15} />
              )}
              {saving ? "Saving invoice..." : "Save & Download PDF"}
            </button>

            <button
              onClick={downloadCurrentInvoice}
              disabled={!date}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E2D9] px-4 py-3 text-xs font-bold text-[#55564F] transition hover:bg-[#F8F7F2] disabled:opacity-60"
            >
              <Download size={15} />
              Download without saving
            </button>

            {generated && (
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-green-700">
                <CheckCircle2 size={15} />
                PDF downloaded!
              </div>
            )}

            <p className="mt-3 text-center text-[10px] leading-4 text-[#99978E]">
              Saved invoices are linked to your account.
            </p>
          </aside>
        </div>

        <section className="mt-8 rounded-xl border border-[#E5E2D9] bg-white p-4 md:p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <History size={18} className="text-[#315BE8]" />
              <div>
                <h2 className="text-sm font-bold">Invoice history</h2>
                <p className="text-[11px] text-[#88877F]">
                  Your saved invoices
                </p>
              </div>
              <span className="ml-1 rounded-full bg-[#F0F2FF] px-2 py-1 text-[10px] font-bold text-[#315BE8]">
                {invoices.length}
              </span>
            </div>

            <button
              onClick={fetchInvoices}
              disabled={loadingHistory}
              className="flex items-center gap-1.5 rounded-lg border border-[#E5E2D9] px-3 py-2 text-xs font-semibold text-[#55564F] hover:bg-[#F8F7F2] disabled:opacity-50"
            >
              <RefreshCw
                size={13}
                className={loadingHistory ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {loadingHistory ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-[#88877F]">
              <LoaderCircle size={16} className="animate-spin" />
              Loading invoices...
            </div>
          ) : invoices.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E5E2D9] py-10 text-center">
              <FileText
                size={25}
                className="mx-auto mb-2 text-[#B5B2A8]"
              />
              <p className="text-sm font-semibold text-[#55564F]">
                No invoices saved yet
              </p>
              <p className="mt-1 text-xs text-[#99978E]">
                Your saved invoices will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {invoices.map((invoice) => (
                <div
                  key={invoice._id}
                  className="flex flex-col gap-3 rounded-lg border border-[#EAE8E0] bg-[#FAF9F6] p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold">
                        {invoice.invoiceNumber}
                      </p>

                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                          invoice.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {invoice.status}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-xs text-[#77766F]">
                      {invoice.customer} · {invoice.business}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-x-3 text-[10px] text-[#99978E]">
                      <span>Date: {invoice.date}</span>
                      <span>{invoice.items.length} item(s)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <p className="text-sm font-extrabold text-[#315BE8]">
                      {currencies[invoice.currency].symbol}
                      {invoice.total.toLocaleString(
                        currencies[invoice.currency].locale,
                        {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }
                      )}
                    </p>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => downloadSavedInvoice(invoice)}
                        title="Download PDF"
                        className="rounded-lg border border-[#E5E2D9] bg-white p-2 text-[#55564F] transition hover:border-[#315BE8] hover:text-[#315BE8]"
                      >
                        <Download size={14} />
                      </button>

                      <button
                        onClick={() => deleteInvoice(invoice._id)}
                        disabled={deletingId === invoice._id}
                        title="Delete invoice"
                        className="rounded-lg border border-[#E5E2D9] bg-white p-2 text-[#99978E] transition hover:border-red-200 hover:text-red-500 disabled:opacity-50"
                      >
                        {deletingId === invoice._id ? (
                          <LoaderCircle
                            size={14}
                            className="animate-spin"
                          />
                        ) : (
                          <Trash2 size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
