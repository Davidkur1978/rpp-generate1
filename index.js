
import { useState } from "react";
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, TextRun } from "docx";

export default function Home() {
  const [formData, setFormData] = useState({
    // Identifikasi
    namaSekolah: "",
    namaGuru: "",
    kelas: "",
    fase: "",
    semester: "",
    mapel: "",
    alokasiWaktu: "",
    // Desain pembelajaran
    modelPembelajaran: "",
    tujuanPembelajaran: "",
    indikator: "",
    langkahPembelajaran: "",
    // Pengalaman belajar
    kegiatanPendahuluan: "",
    kegiatanInti: "",
    kegiatanPenutup: "",
    bahanAlat: "",
    // Asesmen
    jenisAsesmen: "",
    rubrik: "",
    soalContoh: "",
    // Profil & refleksi
    profilPP: "",
    refleksi: ""
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [prompt, setPrompt] = useState("");

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const buildPrompt = () => {
    return `Anda adalah asisten guru. Buat RPP (Rencana Pelaksanaan Pembelajaran) sesuai Kurikulum Merdeka 2025 dengan format terstruktur (Identitas, Capaian Pembelajaran, Tujuan Pembelajaran, Alur Tujuan Pembelajaran (ATP), Kegiatan Pembelajaran (Pendahuluan-Inti-Penutup) yang rinci, Asesmen dan Rubrik, serta Refleksi). Gunakan bahasa Indonesia formal yang mudah dipahami oleh guru SMP.\n\nDATA GURU DAN KELAS:\n- Nama Sekolah: ${formData.namaSekolah}\n- Nama Guru: ${formData.namaGuru}\n- Kelas: ${formData.kelas}\n- Fase: ${formData.fase}\n- Semester: ${formData.semester}\n- Mata Pelajaran: ${formData.mapel}\n- Alokasi Waktu: ${formData.alokasiWaktu} JP\n\nDESAIN PEMBELAJARAN:\n- Model Pembelajaran: ${formData.modelPembelajaran}\n- Tujuan Pembelajaran: ${formData.tujuanPembelajaran}\n- Indikator: ${formData.indikator}\n- Langkah Pembelajaran: ${formData.langkahPembelajaran}\n\nPENGALAMAN BELAJAR:\n- Kegiatan Pendahuluan: ${formData.kegiatanPendahuluan}\n- Kegiatan Inti: ${formData.kegiatanInti}\n- Kegiatan Penutup: ${formData.kegiatanPenutup}\n- Bahan/Alat: ${formData.bahanAlat}\n\nASESMEN:\n- Jenis Asesmen: ${formData.jenisAsesmen}\n- Rubrik: ${formData.rubrik}\n- Soal Contoh: ${formData.soalContoh}\n\nPROFIL PELAJAR PANCASILA & REFLEKSI:\n- Profil: ${formData.profilPP}\n- Refleksi: ${formData.refleksi}\n\nInstruksi: Berikan RPP yang lengkap dan ringkas, gunakan poin bila perlu, batasi hasil sekitar 800-1200 kata.`
  }

  const generate = async () => {
    const p = buildPrompt();
    setPrompt(p);
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate-rpp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: p })
      });
      const data = await res.json();
      if (data?.result) {
        setResult(data.result);
      } else {
        setResult("Tidak ada hasil dari API.");
      }
    } catch (err) {
      console.error(err);
      setResult("Terjadi kesalahan saat memanggil API.");
    } finally {
      setLoading(false);
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(result);
      alert("Teks hasil disalin ke clipboard.");
    } catch (err) {
      alert("Gagal menyalin.");
    }
  }

  const downloadTxt = () => {
    const blob = new Blob([result], { type: "text/plain;charset=utf-8" });
    saveAs(blob, "rpp.txt");
  }

  const downloadDocx = async () => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            children: [new TextRun({ text: "RPP - Hasil Generator", bold: true, size: 28 })]
          }),
          new Paragraph({ children: [new TextRun({ text: result })] })
        ]
      }]
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, "rpp.docx");
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">RPP Generator (ChatGPT)</h1>

        <section className="mb-4">
          <h2 className="font-semibold mb-2">Identifikasi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input name="namaSekolah" placeholder="Nama Sekolah" value={formData.namaSekolah} onChange={handleChange} className="border p-2 rounded" />
            <input name="namaGuru" placeholder="Nama Guru" value={formData.namaGuru} onChange={handleChange} className="border p-2 rounded" />
            <input name="kelas" placeholder="Kelas (contoh: 8A)" value={formData.kelas} onChange={handleChange} className="border p-2 rounded" />
            <input name="fase" placeholder="Fase" value={formData.fase} onChange={handleChange} className="border p-2 rounded" />
            <input name="semester" placeholder="Semester" value={formData.semester} onChange={handleChange} className="border p-2 rounded" />
            <input name="mapel" placeholder="Mata Pelajaran" value={formData.mapel} onChange={handleChange} className="border p-2 rounded" />
            <input name="alokasiWaktu" placeholder="Alokasi Waktu (JP)" value={formData.alokasiWaktu} onChange={handleChange} className="border p-2 rounded" />
          </div>
        </section>

        <section className="mb-4">
          <h2 className="font-semibold mb-2">Desain Pembelajaran</h2>
          <div className="grid grid-cols-1 gap-2">
            <input name="modelPembelajaran" placeholder="Model Pembelajaran" value={formData.modelPembelajaran} onChange={handleChange} className="border p-2 rounded" />
            <input name="tujuanPembelajaran" placeholder="Tujuan Pembelajaran" value={formData.tujuanPembelajaran} onChange={handleChange} className="border p-2 rounded" />
            <input name="indikator" placeholder="Indikator" value={formData.indikator} onChange={handleChange} className="border p-2 rounded" />
            <textarea name="langkahPembelajaran" placeholder="Ringkasan Langkah Pembelajaran" value={formData.langkahPembelajaran} onChange={handleChange} className="border p-2 rounded"></textarea>
          </div>
        </section>

        <section className="mb-4">
          <h2 className="font-semibold mb-2">Pengalaman Belajar</h2>
          <div className="grid grid-cols-1 gap-2">
            <textarea name="kegiatanPendahuluan" placeholder="Kegiatan Pendahuluan" value={formData.kegiatanPendahuluan} onChange={handleChange} className="border p-2 rounded"></textarea>
            <textarea name="kegiatanInti" placeholder="Kegiatan Inti" value={formData.kegiatanInti} onChange={handleChange} className="border p-2 rounded"></textarea>
            <textarea name="kegiatanPenutup" placeholder="Kegiatan Penutup" value={formData.kegiatanPenutup} onChange={handleChange} className="border p-2 rounded"></textarea>
            <input name="bahanAlat" placeholder="Bahan / Alat" value={formData.bahanAlat} onChange={handleChange} className="border p-2 rounded" />
          </div>
        </section>

        <section className="mb-4">
          <h2 className="font-semibold mb-2">Asesmen</h2>
          <div className="grid grid-cols-1 gap-2">
            <input name="jenisAsesmen" placeholder="Jenis Asesmen" value={formData.jenisAsesmen} onChange={handleChange} className="border p-2 rounded" />
            <textarea name="rubrik" placeholder="Rubrik (ringkas)" value={formData.rubrik} onChange={handleChange} className="border p-2 rounded"></textarea>
            <textarea name="soalContoh" placeholder="Soal Contoh" value={formData.soalContoh} onChange={handleChange} className="border p-2 rounded"></textarea>
          </div>
        </section>

        <section className="mb-4">
          <h2 className="font-semibold mb-2">Profil Pelajar Pancasila & Refleksi</h2>
          <div className="grid grid-cols-1 gap-2">
            <input name="profilPP" placeholder="Profil Pelajar Pancasila" value={formData.profilPP} onChange={handleChange} className="border p-2 rounded" />
            <textarea name="refleksi" placeholder="Refleksi guru" value={formData.refleksi} onChange={handleChange} className="border p-2 rounded"></textarea>
          </div>
        </section>

        <div className="flex gap-2">
          <button onClick={generate} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
            {loading ? "Menghasilkan..." : "Generate RPP"}
          </button>
          <button onClick={copyToClipboard} className="bg-gray-200 px-4 py-2 rounded">Copy</button>
          <button onClick={downloadTxt} className="bg-gray-200 px-4 py-2 rounded">Download .txt</button>
          <button onClick={downloadDocx} className="bg-gray-200 px-4 py-2 rounded">Download .docx</button>
        </div>

        <div className="mt-6">
          <h2 className="font-semibold mb-2">Prompt (untuk referensi)</h2>
          <pre className="bg-gray-50 p-3 rounded whitespace-pre-wrap">{prompt}</pre>
        </div>

        <div className="mt-6">
          <h2 className="font-semibold mb-2">Hasil RPP</h2>
          <div className="whitespace-pre-wrap bg-gray-50 p-4 rounded min-h-[150px]">
            {result || <span className="text-gray-400">Belum ada hasil. Klik "Generate RPP".</span>}
          </div>
        </div>

      </div>
    </div>
  )
}
