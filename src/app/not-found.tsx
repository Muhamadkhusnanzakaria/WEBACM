import Button from "@/components/ui/button";

export default function NotFound() {
  return (
    <main
      id="main"
      className="container-acm flex min-h-svh flex-col justify-center pb-20 pt-40"
    >
      <p className="text-eyebrow text-lime">Error 404</p>
      <h1 className="text-display mt-6">
        Lost in
        <br />
        <span className="text-outline">the grid.</span>
      </h1>
      <p className="mt-8 max-w-md text-lg text-muted">
        Halaman yang Anda cari tidak ditemukan atau sudah dipindahkan.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Kembali ke Beranda</Button>
        <Button href="/services" variant="outline">
          Lihat Layanan
        </Button>
      </div>
    </main>
  );
}