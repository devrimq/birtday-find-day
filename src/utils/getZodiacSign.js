export default function getZodiacSign(day, month) {
	const zodiacSigns = [
		{ name: "Oğlak", start: [12, 22], end: [1, 19] },
		{ name: "Kova", start: [1, 20], end: [2, 18] },
		{ name: "Balık", start: [2, 19], end: [3, 20] },
		{ name: "Koç", start: [3, 21], end: [4, 19] },
		{ name: "Boğa", start: [4, 20], end: [5, 20] },
		{ name: "İkizler", start: [5, 21], end: [6, 20] },
		{ name: "Yengeç", start: [6, 21], end: [7, 22] },
		{ name: "Aslan", start: [7, 23], end: [8, 22] },
		{ name: "Başak", start: [8, 23], end: [9, 22] },
		{ name: "Terazi", start: [9, 23], end: [10, 22] },
		{ name: "Akrep", start: [10, 23], end: [11, 21] },
		{ name: "Yay", start: [11, 22], end: [12, 21] },
	];

	for (let sign of zodiacSigns) {
		const [startMonth, startDay] = sign.start;
		const [endMonth, endDay] = sign.end;

		if (
			(month === startMonth && day >= startDay) ||
			(month === endMonth && day <= endDay)
		) {
			return sign.name;
		}
	}
	return "Bilinmeyen Burç";
}
