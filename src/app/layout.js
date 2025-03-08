import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "Doğum Günü Bilgi Uygulaması 🎂",
	description:
		"Doğduğun gün hakkında detaylı bilgiler al! Burcunu, haftanın gününü, ünlüleri ve önemli olayları öğren.",
	keywords: "doğum günü, burç, tarih, önemli olaylar, wikipedia, astroloji",
	author: "Senin İsmin",
	icons: {
		icon: "/favicon.png", // ✅ Favicon yolu (public klasöründen okunur)
	},
	openGraph: {
		title: "Doğum Günü Bilgi Uygulaması 🎂",
		description:
			"Doğduğun gün hakkında detaylı bilgiler al! Burcunu, haftanın gününü, ünlüleri ve önemli olayları öğren.",
		url: "https://seninsiten.com", // ✅ Gerçek domain adresini buraya ekle
		site_name: "Doğum Günü Uygulaması",
		images: [
			{
				url: "/meta-image.png", // ✅ Open Graph görseli (public klasörüne ekle)
				width: 1200,
				height: 630,
				alt: "Doğum Günü Uygulaması",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Doğum Günü Bilgi Uygulaması 🎂",
		description:
			"Doğduğun gün hakkında detaylı bilgiler al! Burcunu, haftanın gününü, ünlüleri ve önemli olayları öğren.",
		images: ["/meta-image.png"],
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang='tr'>
			<head>
				<link rel='icon' href='/favicon.png' sizes='any' />
				<link rel='apple-touch-icon' href='/favicon.png' />
				<meta name='viewport' content='width=device-width, initial-scale=1.0' />
				<meta name='theme-color' content='#ffffff' />
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				{children}
			</body>
		</html>
	);
}
