export default function getDateInfo(dateString) {
	const days = [
		"Pazar",
		"Pazartesi",
		"Salı",
		"Çarşamba",
		"Perşembe",
		"Cuma",
		"Cumartesi",
	];
	const months = [
		"Ocak",
		"Şubat",
		"Mart",
		"Nisan",
		"Mayıs",
		"Haziran",
		"Temmuz",
		"Ağustos",
		"Eylül",
		"Ekim",
		"Kasım",
		"Aralık",
	];

	const dateObj = new Date(dateString);
	if (isNaN(dateObj.getTime())) {
		return {
			dayName: "Geçersiz",
			monthName: "Tarih",
			formattedDate: "Geçersiz Tarih",
		};
	}

	const dayName = days[dateObj.getDay()]; // Haftanın günü
	const monthName = months[dateObj.getMonth()]; // Ay adı
	const day = dateObj.getDate(); // Gün
	const year = dateObj.getFullYear(); // Yıl

	// 📌 Tarihi "11 Mart 1971" formatına çevir
	const formattedDate = `${day} ${monthName} ${year}`;

	return { dayName, monthName, formattedDate };
}
