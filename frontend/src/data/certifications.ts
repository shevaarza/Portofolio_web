export interface Certification {
  title: string;
  issuer: string;
  issuedDate: string;
  validUntil?: string;
  credentialId?: string;
  credentialUrl?: string;
  file: string; // bisa .pdf atau .png/.jpg
}

export const certifications: Certification[] = [
  {
    title: "Belajar Dasar Git dengan GitHub",
    issuer: "Dicoding Indonesia",
    issuedDate: "15 Februari 2026",
    validUntil: "15 Februari 2029",
    credentialId: "98XW0YN29XM3",
    credentialUrl: "https://www.dicoding.com/certificates/98XW0YN29XM3",
    file: "/images/certificates/Belajar_Git_Dicoding.pdf",
  },
  {
    title: "Deep Learning",
    issuer: "Dicoding Indonesia",
    issuedDate: "Juni 2026",
    credentialUrl: "",
    file: "/images/certificates/Deep Learning_Sertifikasi.pdf",
  },
  {
    title: "Fundamental Deep Learning",
    issuer: "Dicoding Indonesia",
    issuedDate: "Juni 2026",
    credentialUrl: "",
    file: "/images/certificates/Fundamental_Deep Learning.pdf",
  },
  {
    title: "Fundamental Machine Learning",
    issuer: "Dicoding Indonesia",
    issuedDate: "Juni 2026",
    credentialUrl: "",
    file: "/images/certificates/Fundamental_Mechine Learning.pdf",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Dicoding Indonesia",
    issuedDate: "Januari 2026",
    credentialUrl: "",
    file: "/images/certificates/Introduction_AI_Dicoding.pdf",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    issuedDate: "Juni 2026",
    credentialUrl: "",
    file: "/images/certificates/Python_Couse_Dicoding.pdf",
  },
  {
    title: "Pengenalan ke Logika Pemrograman",
    issuer: "Dicoding Indonesia",
    issuedDate: "Juni 2026",
    credentialUrl: "",
    file: "/images/certificates/Logika_Pemerogaman_Dicoding.pdf",
  },
  {
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Indonesia",
    issuedDate: "Januari 2026",
    credentialUrl: "",
    file: "/images/certificates/Introduction_Financial_Dicoding.pdf",
  },
  {
    title: "NVIDIA Deep Learning / AI Certification",
    issuer: "NVIDIA",
    issuedDate: "Januari 2026",
    credentialUrl: "",
    file: "/images/certificates/Sertifikat Nvida.pdf",
  },
  {
    title: "IPEC Certification",
    issuer: "IPEC",
    issuedDate: "April 2026",
    credentialUrl: "",
    file: "/images/certificates/Ipec_Sertifikasi.png",
  },
  {
    title: "Futurepreneur Certification",
    issuer: "Futurepreneur",
    issuedDate: "Januari 2026",
    credentialUrl: "",
    file: "/images/certificates/Futureprenumenure_Sertifikasi.pdf",
  },
];