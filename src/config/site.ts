export const site = {
  companyName: "PADOX PRO",
  productName: "PADOX PRO",
  metadata: {
    title: "PADOX PRO | Rahsia Tahan 45 Minit",
    description: "PADOX PRO — formulasi khusus untuk lelaki.",
  },
  phone: "+60 11-5771 4468",
  email: "hello@sprayup.my",
  whatsapp: {
    number: "601157714468",
    prefilledMessage: "Hai, saya berminat dengan *PADOX PRO*. Boleh saya dapatkan maklumat lanjut?",
    get url() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.prefilledMessage)}`;
    },
    ariaLabel: "Hubungi kami di WhatsApp",
  },
  // Pelanggan transfer manual ke akaun ini, kemudian hantar resit ke WhatsApp admin.
  bankTransfer: {
    bankName: "Maybank",
    accountName: "Trulab Studio",
    accountNumber: "5147 6742 0283",
    adminWhatsapp: "601157714468",
  },
  socialLinks: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
  links: {
    packagesAnchor: "#pakej",
    tutorialVideo: "https://www.youtube-nocookie.com/embed/11jfM7Xp81E?controls=0&rel=0&modestbranding=1&playsinline=1",
  },
} as const;
