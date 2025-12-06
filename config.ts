
// KONFIGURASI WEBSITE UNDANGAN
// Silahkan edit bagian di bawah ini sesuai dengan data pernikahan.

export const config = {
  // 1. MP3 Audio Background
  music: {
    url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=chinese-traditional-11003.mp3", // Ganti dengan link MP3 Anda
    autoplay: true,
  },

  // 2. Data Tanggal Pernikahan (Format: YYYY-MM-DDTHH:mm:ss)
  weddingDate: "2024-12-25T08:00:00", 

  // 3. Data Mempelai
  couple: {
    groom: {
      firstName: "Liam",
      fullName: "Liam Anderson",
      description: "Putra Pertama dari Bpk. John Anderson & Ibu Mary Jane",
      photo: "https://picsum.photos/seed/groom/400/500?grayscale", // Ganti dengan URL foto pria
    },
    bride: {
      firstName: "Olivia",
      fullName: "Olivia Wilson",
      description: "Putri Kedua dari Bpk. Robert Wilson & Ibu Sarah Connor",
      photo: "https://picsum.photos/seed/bride/400/500?grayscale", // Ganti dengan URL foto wanita
    },
  },

  // 4. Teks & Kata Mutiara
  texts: {
    heroTitle: "WE ARE GETTING MARRIED",
    heroDate: "25 . 12 . 2024", // Tampilan teks tanggal di halaman depan
    greetingHeader: "Om Swastiastu", // Salam pembuka
    quote: "\"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.\"",
    quoteSource: "(QS. Ar-Rum: 21)",
    closingTitle: "Thank You",
    closingText: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
  },

  // 5. Rangkaian Acara (Bisa tambah atau kurangi)
  events: [
    {
      id: 1,
      title: "Akad Nikah",
      time: "08:00 - 10:00 WIB",
      locationName: "Masjid Agung Al-Azhar",
      address: "Jl. Sisingamangaraja, Jakarta Selatan",
    },
    {
      id: 2,
      title: "Resepsi",
      time: "11:00 - 13:00 WIB",
      locationName: "The Dharmawangsa Hotel",
      address: "Grand Ballroom, Jakarta Selatan",
    },
  ],

  // 6. Lokasi & Peta
  location: {
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.338662973792!2d106.7973803147688!3d-6.241039995482349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f16b2507850f%3A0x6338a0c20188680!2sThe%20Dharmawangsa%20Jakarta!5e0!3m2!1sen!2sid!4v1645498263123!5m2!1sen!2sid", // Ambil dari Google Maps -> Share -> Embed a map
    googleMapsLink: "https://goo.gl/maps/example", // Link untuk tombol "Buka Google Maps"
  },

  // 7. Galeri Foto
  gallery: [
    "https://picsum.photos/seed/wedding1/600/600?grayscale",
    "https://picsum.photos/seed/wedding2/600/600?grayscale",
    "https://picsum.photos/seed/wedding3/600/600?grayscale",
    "https://picsum.photos/seed/wedding4/600/600?grayscale",
    "https://picsum.photos/seed/wedding5/600/600?grayscale",
    "https://picsum.photos/seed/wedding6/600/600?grayscale",
  ],

  // 8. Hadiah / Rekening
  gift: {
    bankName: "BCA",
    bankLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/2560px-Bank_Central_Asia.svg.png",
    accountNumber: "123 456 7890",
    accountName: "Liam Anderson",
  },

  // 9. Gambar Background
  backgrounds: {
    welcome: "https://picsum.photos/seed/inkbg1/1920/1080?grayscale",
    hero: "https://picsum.photos/seed/weddinghero/1920/1080?grayscale",
    flowerDecor: "https://picsum.photos/seed/flower/200/200?grayscale",
  }
};
