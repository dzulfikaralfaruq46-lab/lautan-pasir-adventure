
import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import destinations from '../destinations'
import { supabase } from '../supabaseClient'
import './DestinationDetail.css'

function DestinationDetail() {
  const { slug } = useParams()

  const mountain = destinations.find((item) => item.slug === slug)

  const [tripType, setTripType] = useState('Camping Trip')
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // ======================================
  // SIMPAN BOOKING KE SUPABASE
  // ======================================

  const handleBooking = async (event) => {
    event.preventDefault()

    if (loading) return

    setLoading(true)
    setErrorMessage('')
    setBooking(null)

    const formData = new FormData(event.currentTarget)

    const data = {
      name: formData.get('name').trim(),
      age: Number(formData.get('age')),
      whatsapp: formData.get('whatsapp').trim(),
      domicile: formData.get('domicile').trim(),
      mountain: mountain.name,
      trip_type: tripType,
      departure_date: formData.get('date'),
      participants: Number(formData.get('participants')),
      experience: formData.get('experience'),
      equipment: formData.get('equipment'),
      transport: formData.get('transport'),
    }

    // Validasi tambahan
    if (
      !data.name ||
      !data.whatsapp ||
      !data.domicile ||
      !data.departure_date
    ) {
      setErrorMessage('Mohon lengkapi seluruh informasi booking.')
      setLoading(false)
      return
    }

    if (tripType === 'Tektok Trip' && !mountain.tektokDuration) {
      setErrorMessage('Paket Tektok tidak tersedia untuk destinasi ini.')
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase
        .from('bookings')
        .insert([data])

      if (error) {
        throw error
      }

      // Simpan ringkasan hanya setelah database berhasil
      setBooking({
        ...data,
        tripType: data.trip_type,
        date: data.departure_date,
      })

      // Reset formulir
      event.currentTarget.reset()
      setTripType('Camping Trip')

    } catch (error) {
      console.error('Booking error:', error)

      setErrorMessage(
        error.message ||
        'Booking gagal disimpan. Silakan coba kembali.'
      )

    } finally {
      setLoading(false)
    }
  }

  // ======================================
  // KONFIRMASI WHATSAPP
  // ======================================

  const handleWhatsApp = () => {
    if (!booking) return

    const adminNumber = '6282134611577'

    const message = `
Halo Lautan Pasir Adventure!

Saya ingin melakukan konsultasi dan booking private trip.

INFORMASI PELANGGAN
Nama: ${booking.name}
Usia: ${booking.age} tahun
WhatsApp: ${booking.whatsapp}
Domisili: ${booking.domicile}

RENCANA PENDAKIAN
Gunung: ${booking.mountain}
Jenis Trip: ${booking.tripType}
Tanggal: ${booking.date}
Jumlah Peserta: ${booking.participants} orang
Pengalaman Mendaki: ${booking.experience}

KEBUTUHAN TAMBAHAN
Sewa Alat: ${booking.equipment}
Transportasi dari Semarang: ${booking.transport}

Saya sudah mengirimkan rencana booking melalui website.
Mohon informasi lebih lanjut mengenai ketersediaan trip dan detail harganya.

Terima kasih!
    `

    window.open(
      `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  // ======================================
  // DESTINATION NOT FOUND
  // ======================================

  if (!mountain) {
    return (
      <main className="not-found">
        <h1>Destinasi Tidak Ditemukan</h1>
        <p>Maaf, destinasi yang kamu cari belum tersedia.</p>

        <Link to="/" className="detail-button">
          Kembali ke Beranda
        </Link>
      </main>
    )
  }

  // ======================================
  // MAIN PAGE
  // ======================================

  return (
    <main className="detail-page">

      {/* NAVBAR */}
      <nav className="detail-navbar">
        <Link to="/" className="detail-brand">
          LAUTAN PASIR
          <span>ADVENTURE</span>
        </Link>

        <Link to="/" className="back-home">
          ← Kembali ke Beranda
        </Link>
      </nav>

      {/* HERO */}
      <section
        className="detail-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(12,30,24,0.35), rgba(12,30,24,0.75)), url("${mountain.heroImage || mountain.image}")`
        }}
      >
        <div className="detail-hero-content">
          <p className="detail-label">
            DESTINASI PRIVATE TRIP
          </p>

          <h1>{mountain.name}</h1>

          <p className="detail-location">
            {mountain.location}
          </p>

          <p className="detail-intro">
            Temukan pengalaman perjalanan gunung yang
            berkesan bersama Lautan Pasir Adventure.
          </p>

          <a href="#informasi" className="detail-button">
            Jelajahi Destinasi ↓
          </a>
        </div>
      </section>

      {/* INFORMASI GUNUNG */}
      <section className="detail-information" id="informasi">
        <div className="detail-heading">
          <p className="detail-label">
            KENALI DESTINASIMU
          </p>

          <h2>
            Petualangan Dimulai
            <br />
            dari Sini.
          </h2>

          <p>{mountain.description}</p>
        </div>

        <div className="mountain-facts">
          <div className="fact-card">
            <span>LOKASI</span>
            <strong>{mountain.location}</strong>
          </div>

          <div className="fact-card">
            <span>TINGKAT KESULITAN</span>
            <strong>{mountain.level}</strong>
          </div>

          <div className="fact-card">
            <span>DURASI CAMPING</span>
            <strong>{mountain.campDuration}</strong>
          </div>

          <div className="fact-card">
            <span>DURASI TEKTOK</span>
            <strong>
              {mountain.tektokDuration || 'Tidak Tersedia'}
            </strong>
          </div>
        </div>
      </section>

      {/* GALERI */}
      <section className="detail-gallery">
        <img src={mountain.image} alt={mountain.name} />

        <div className="gallery-caption">
          <p>LAUTAN PASIR ADVENTURE</p>
          <h2>Jelajahi Keindahan Alam Indonesia.</h2>
        </div>
      </section>

      {/* PILIH PAKET */}
      <section className="detail-packages" id="paket">
        <div className="detail-heading">
          <p className="detail-label">
            PILIH PERJALANANMU
          </p>

          <h2>
            Temukan Cara Terbaik
            <br />
            Menikmati Gunung.
          </h2>

          <p>
            Pilih jenis perjalanan yang sesuai dengan rencanamu.
          </p>
        </div>

        <div className="detail-package-grid">

          {/* CAMPING */}
          <article className="detail-package-card">
            <span className="detail-package-number">01</span>

            <h3>Camping Trip</h3>

            <p>
              Nikmati pengalaman bermalam di alam terbuka
              bersama tim kami.
            </p>

            <div className="package-duration-detail">
              <span>ESTIMASI DURASI</span>
              <strong>{mountain.campDuration}</strong>
            </div>

            <a
              href="#booking"
              className="detail-package-link"
              onClick={() => {
                setTripType('Camping Trip')
                setBooking(null)
              }}
            >
              Pilih Camping Trip →
            </a>
          </article>

          {/* TEKTOK */}
          <article className="detail-package-card">
            <span className="detail-package-number">02</span>

            <h3>Tektok Trip</h3>

            {mountain.tektokDuration ? (
              <>
                <p>
                  Jelajahi keindahan gunung dan kembali
                  pada hari yang sama.
                </p>

                <div className="package-duration-detail">
                  <span>ESTIMASI DURASI</span>
                  <strong>{mountain.tektokDuration}</strong>
                </div>

                <a
                  href="#booking"
                  className="detail-package-link"
                  onClick={() => {
                    setTripType('Tektok Trip')
                    setBooking(null)
                  }}
                >
                  Pilih Tektok Trip →
                </a>
              </>
            ) : (
              <>
                <p>
                  Paket Tektok belum tersedia untuk destinasi ini.
                </p>

                <div className="package-duration-detail">
                  <span>STATUS PAKET</span>
                  <strong className="package-unavailable">
                    Tidak Tersedia
                  </strong>
                </div>
              </>
            )}
          </article>
        </div>

        <p className="detail-disclaimer">
          Durasi dan ketersediaan perjalanan perlu dikonfirmasi
          berdasarkan jalur, cuaca, perizinan, dan kesiapan operasional.
        </p>
      </section>

      {/* FORM BOOKING */}
      <section className="booking-section" id="booking">

        <div className="detail-heading">
          <p className="detail-label">
            START YOUR ADVENTURE
          </p>

          <h2>
            Rencanakan Perjalanan
            <br />
            Bersama Kami.
          </h2>

          <p>
            Lengkapi informasi berikut agar tim kami dapat
            membantu mempersiapkan perjalananmu.
          </p>
        </div>

        <form
          className="booking-form"
          onSubmit={handleBooking}
        >

          {/* INFORMASI PELANGGAN */}
          <div className="booking-form-heading">
            <span>01</span>
            <div>
              <h3>Informasi Pelanggan</h3>
              <p>Kenali kamu lebih dekat.</p>
            </div>
          </div>

          <div className="form-group">
            <label>Nama Lengkap *</label>
            <input
              type="text"
              name="name"
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>

          <div className="form-group">
            <label>Usia *</label>
            <input
              type="number"
              name="age"
              min="1"
              max="100"
              placeholder="Masukkan usia"
              required
            />
          </div>

          <div className="form-group">
            <label>Nomor WhatsApp *</label>
            <input
              type="tel"
              name="whatsapp"
              placeholder="Contoh: 081234567890"
              required
            />
          </div>

          <div className="form-group">
            <label>Domisili / Kota Asal *</label>
            <input
              type="text"
              name="domicile"
              placeholder="Contoh: Klaten"
              required
            />
          </div>

          {/* RENCANA PENDAKIAN */}
          <div className="booking-form-heading">
            <span>02</span>
            <div>
              <h3>Rencana Pendakian</h3>
              <p>Tentukan perjalanan impianmu.</p>
            </div>
          </div>

          <div className="form-group">
            <label>Gunung Tujuan</label>
            <input
              value={mountain.name}
              readOnly
            />
          </div>

          <div className="form-group">
            <label>Jenis Perjalanan *</label>
            <select
              value={tripType}
              onChange={(event) => {
                setTripType(event.target.value)
                setBooking(null)
                setErrorMessage('')
              }}
            >
              <option value="Camping Trip">
                Camping Trip
              </option>

              {mountain.tektokDuration && (
                <option value="Tektok Trip">
                  Tektok Trip
                </option>
              )}
            </select>
          </div>

          <div className="form-group">
            <label>Tanggal Pendakian *</label>
            <input
              type="date"
              name="date"
              min={new Date().toLocaleDateString('en-CA')}
              required
            />
          </div>

          <div className="form-group">
            <label>Jumlah Peserta *</label>
            <input
              type="number"
              name="participants"
              min="1"
              max="50"
              placeholder="Jumlah peserta"
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Pengalaman Mendaki *</label>
            <select
              name="experience"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih pengalaman mendaki
              </option>
              <option value="Pemula">Pemula</option>
              <option value="Pernah">Pernah mendaki</option>
              <option value="Sering">Sering mendaki</option>
            </select>
          </div>

          {/* KEBUTUHAN TAMBAHAN */}
          <div className="booking-form-heading">
            <span>03</span>
            <div>
              <h3>Kebutuhan Tambahan</h3>
              <p>Persiapkan kebutuhan perjalananmu.</p>
            </div>
          </div>

          <div className="form-group">
            <label>Apakah membutuhkan sewa alat? *</label>
            <select
              name="equipment"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih jawaban
              </option>
              <option value="Ya">Ya</option>
              <option value="Tidak">Tidak</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              Membutuhkan transportasi dari Semarang? *
            </label>
            <select
              name="transport"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih jawaban
              </option>
              <option value="Ya">Ya</option>
              <option value="Tidak">Tidak</option>
            </select>
          </div>

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div
              className="booking-error"
              role="alert"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            className="booking-submit"
            disabled={loading}
          >
            {loading
              ? 'Menyimpan Booking...'
              : 'Buat Rencana Booking →'}
          </button>

        </form>

        {/* BOOKING SUMMARY */}
        {booking && (
          <div className="booking-summary">
            <p className="detail-label">
              BOOKING SUMMARY
            </p>

            <h3>Rencana Perjalanan Berhasil Dibuat!</h3>

            <p>
              Data booking kamu sudah berhasil tersimpan.
              Silakan lanjutkan konfirmasi dengan tim kami.
            </p>

            <div className="summary-item">
              <span>Nama</span>
              <strong>{booking.name}</strong>
            </div>

            <div className="summary-item">
              <span>Usia</span>
              <strong>{booking.age} tahun</strong>
            </div>

            <div className="summary-item">
              <span>WhatsApp</span>
              <strong>{booking.whatsapp}</strong>
            </div>

            <div className="summary-item">
              <span>Domisili</span>
              <strong>{booking.domicile}</strong>
            </div>

            <div className="summary-item">
              <span>Gunung</span>
              <strong>{booking.mountain}</strong>
            </div>

            <div className="summary-item">
              <span>Jenis Trip</span>
              <strong>{booking.tripType}</strong>
            </div>

            <div className="summary-item">
              <span>Tanggal</span>
              <strong>{booking.date}</strong>
            </div>

            <div className="summary-item">
              <span>Jumlah Peserta</span>
              <strong>{booking.participants} orang</strong>
            </div>

            <div className="summary-item">
              <span>Pengalaman</span>
              <strong>{booking.experience}</strong>
            </div>

            <div className="summary-item">
              <span>Sewa Alat</span>
              <strong>{booking.equipment}</strong>
            </div>

            <div className="summary-item">
              <span>Transportasi Semarang</span>
              <strong>{booking.transport}</strong>
            </div>

            <p className="summary-note">
              Silakan lanjutkan konfirmasi melalui WhatsApp
              untuk pengecekan ketersediaan dan detail perjalanan.
            </p>

            <button
              type="button"
              className="whatsapp-button"
              onClick={handleWhatsApp}
            >
              ☏ Konfirmasi Booking via WhatsApp
            </button>
          </div>
        )}

      </section>

      {/* FOOTER */}
      <footer className="detail-footer">
        <h3>LAUTAN PASIR ADVENTURE</h3>

        <p>Perjalananmu, Petualanganmu.</p>

        <p>
          © 2026 Lautan Pasir Adventure.
          All rights reserved.
        </p>
      </footer>

    </main>
  )
}

export default DestinationDetail
