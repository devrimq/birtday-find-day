import { useState, useEffect } from "react";

export default function useOnThisDay(date) {
	const [birthDayEvents, setBirthDayEvents] = useState([]);
	const [sameYearSameDayBirths, setSameYearSameDayBirths] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchEvents = async () => {
		if (!date) {
			console.warn("⚠️ Tarih bilgisi yok, API çağrısı yapılmayacak.");
			return;
		}

		setLoading(true);
		setError(null);

		const [year, month, day] = date.split("-").map(Number);
		console.log(`📡 API için tarih: ${day} / ${month} / ${year}`);

		// 📌 Ay isimlerini Türkçeleştir
		const aylar = [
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
		const turkceAy = aylar[month - 1];

		try {
			const response = await fetch(
				`https://api.wikimedia.org/feed/v1/wikipedia/tr/onthisday/all/${month}/${day}`
			);

			if (!response.ok) {
				if (response.status === 500) {
					throw new Error(
						"📡 Sunucu hatası! Lütfen birkaç dakika sonra tekrar dene."
					);
				} else if (response.status === 404) {
					throw new Error(
						"📌 Bu tarihle ilgili Wikipedia'da kayıtlı bir bilgi yok."
					);
				} else {
					throw new Error(`API Hatası: ${response.status}`);
				}
			}

			const data = await response.json();
			console.log("📡 API Yanıtı:", data);

			if (!data || Object.keys(data).length === 0) {
				throw new Error("⚠️ API veri döndürmedi!");
			}

			// 🔥 Olayları tarih + link formatında işle
			const formattedEvents = data.events.map((event) => {
				const eventYear = event.year;
				const eventText = event.text;

				// 📌 Eğer olayın Wikipedia sayfası varsa, link ekleyelim
				let eventLink = "";
				if (event.pages?.length > 0) {
					const pageTitle = event.pages[0].title.replace(/ /g, "_");
					eventLink = `https://tr.wikipedia.org/wiki/${pageTitle}`;
				}

				return {
					year: eventYear,
					text: eventText,
					link: eventLink, // 🔗 Wikipedia linki varsa burada olacak
				};
			});

			// 🔥 Doğumları da aynı şekilde işleyelim
			const formattedBirths = data.births.map((person) => {
				const birthYear = person.year;
				const birthText = person.text;

				let birthLink = "";
				if (person.pages?.length > 0) {
					const pageTitle = person.pages[0].title.replace(/ /g, "_");
					birthLink = `https://tr.wikipedia.org/wiki/${pageTitle}`;
				}

				return {
					year: birthYear,
					text: birthText,
					link: birthLink,
				};
			});

			setBirthDayEvents(
				formattedEvents.length > 0
					? formattedEvents
					: [
							{
								year: "-",
								text: "📌 Bu tarihte önemli bir olay bulunamadı.",
								link: "",
							},
					  ]
			);

			setSameYearSameDayBirths(
				formattedBirths.length > 0
					? formattedBirths
					: [
							{
								year: "-",
								text: "🎂 Bu tarihte doğan önemli biri bulunamadı.",
								link: "",
							},
					  ]
			);

			setError(null);
		} catch (err) {
			console.error("⚠️ API İsteğinde Hata:", err);
			setError(err.message || "Veri çekme hatası!");
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchEvents();
	}, [date]);

	return {
		birthDayEvents,
		sameYearSameDayBirths,
		loading,
		error,
		refetchEvents: fetchEvents,
	};
}
