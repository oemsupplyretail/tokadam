import Link from "next/link";
import { PurchaseEvent } from "@/components/AnalyticsEvents";
import { site } from "@/config/site";
import { getOrderForTransfer } from "@/lib/orders";
import { CopyButton } from "./CopyButton";
import "../../checkout/checkout.css";
import "./transfer.css";

type TransferPageProps = {
  searchParams: Promise<{ order_id?: string }>;
};

export default async function TransferPage({ searchParams }: TransferPageProps) {
  const { order_id: orderId } = await searchParams;
  const order = orderId ? await getOrderForTransfer(orderId) : null;

  if (!order) {
    return <main className="checkout-shell"><section className="checkout-empty"><p className="checkout-kicker">PADOX PRO</p><h1>Pesanan tidak ditemui</h1><p>Sila hubungi kami di WhatsApp jika anda perlukan bantuan.</p><Link href="/">Kembali ke halaman utama</Link></section></main>;
  }

  const { bankName, accountName, accountNumber, adminWhatsapp } = site.bankTransfer;
  const reference = order.id.slice(0, 8).toUpperCase();
  const total = `RM${order.total.toFixed(2)}`;
  const whatsappMessage = [
    "Salam admin, saya dah buat transfer untuk pesanan PADOX PRO.",
    "",
    `No. pesanan: #${reference}`,
    `Nama: ${order.customerName}`,
    `Pakej: ${order.packageName}`,
    `Jumlah: ${total}`,
    "",
    "Berikut resit pembayaran saya:",
  ].join("\n");
  const whatsappUrl = `https://wa.me/${adminWhatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  if (order.status === "Paid") {
    return <main className="checkout-shell"><section className="checkout-empty"><p className="checkout-kicker">PADOX PRO</p><h1>Pembayaran disahkan</h1><p>Terima kasih. Pesanan <strong>#{reference}</strong> sedang disediakan untuk penghantaran.</p><Link href="/">Kembali ke halaman utama</Link></section></main>;
  }

  return (
    <main className="checkout-shell">
      <PurchaseEvent />
      <div className="checkout-header"><Link className="checkout-brand" href="/">PADOX <span>PRO</span></Link><p>Pesanan #{reference}</p></div>
      <section className="checkout-card transfer-card">
        <p className="checkout-kicker">PESANAN DITERIMA</p>
        <h1>Lengkapkan pembayaran anda</h1>
        <p className="transfer-intro">Sila buat transfer <strong>{total}</strong> ke akaun di bawah, kemudian hantar resit ke WhatsApp admin. Pesanan akan diproses selepas pembayaran disahkan.</p>

        <ol className="transfer-steps">
          <li>
            <span>1</span>
            <div>
              <strong>Transfer ke akaun ini</strong>
              <dl className="transfer-bank">
                <div><dt>Bank</dt><dd>{bankName}</dd></div>
                <div><dt>Nama akaun</dt><dd>{accountName}</dd></div>
                <div><dt>No. akaun</dt><dd>{accountNumber} <CopyButton value={accountNumber.replace(/\s/g, "")} /></dd></div>
                <div><dt>Jumlah</dt><dd>{total} <CopyButton value={order.total.toFixed(2)} /></dd></div>
                <div><dt>Rujukan</dt><dd>{reference} <CopyButton value={reference} /></dd></div>
              </dl>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <strong>Hantar resit ke WhatsApp admin</strong>
              <p>Tekan butang di bawah dan lampirkan screenshot resit transfer anda.</p>
              <a className="transfer-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Hantar resit ke WhatsApp</a>
              <small>Admin: 011-5771 4468</small>
            </div>
          </li>
        </ol>
      </section>
    </main>
  );
}
