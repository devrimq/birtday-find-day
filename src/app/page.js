"use client";
import { useState } from "react";
import BirthdayForm from "@/components/BirthdayForm";
import getDateInfo from "@/utils/getDateInfo";
import getZodiacSign from "@/utils/getZodiacSign";
import useOnThisDay from "@/hooks/useOnThisDay";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
	const [selectedDate, setSelectedDate] = useState("");
	const [formattedDate, setFormattedDate] = useState("");
	const [weekday, setWeekday] = useState("");
	const [zodiacSign, setZodiacSign] = useState("");

	const {
		birthDayEvents,
		sameYearSameDayBirths,
		loading,
		error,
		refetchEvents,
	} = useOnThisDay(selectedDate);

	const handleDateSubmit = (date) => {
		console.log("📌 Kullanıcının seçtiği tarih:", date);

		const { dayName, monthName, formattedDate } = getDateInfo(date);

		const dateObj = new Date(date);
		if (isNaN(dateObj.getTime())) {
			console.error("🚨 Hata: Geçersiz tarih seçildi!", date);
			return;
		}

		const day = String(dateObj.getDate()).padStart(2, "0");
		const month = String(dateObj.getMonth() + 1).padStart(2, "0");
		const year = dateObj.getFullYear();

		console.log(`📡 API'ye gidecek format: ${year}-${month}-${day}`);

		setSelectedDate(`${year}-${month}-${day}`);
		setFormattedDate(formattedDate);
		setWeekday(dayName);
		setZodiacSign(getZodiacSign(Number(day), Number(month)));
	};

	return (
		<div className='flex flex-col h-screen w-screen'>
			<Header />
			{/* Ana içerik: flex-1 ile ekranı tam doldurur */}
			<div className='flex flex-col flex-1 items-center justify-center p-4 sm:p-8 bg-gray-100'>
				<h1 className='text-2xl sm:text-3xl font-bold text-center mb-4'>
					🎂 Doğum Günü Bilgileri
				</h1>

				<div className='w-full max-w-md bg-white p-6 rounded-lg shadow-md'>
					<BirthdayForm onSubmit={handleDateSubmit} />
				</div>

				{selectedDate && (
					<div className='mt-6 w-full max-w-lg bg-white p-6 rounded-lg shadow-md'>
						<p className='text-lg text-center'>
							📅 <strong>{formattedDate}</strong> tarihinde doğdun! <br />
							🗓 Haftanın günü: <strong>{weekday}</strong> <br />
							🔮 Burcun: <strong>{zodiacSign}</strong>
						</p>

						{loading && (
							<div className='flex flex-col items-center justify-center mt-4'>
								<div className='w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin'></div>
								<p className='mt-2 text-gray-600'>🔄 Lütfen bekleyin...</p>
							</div>
						)}

						{/* 📌 Hata mesajı ve "Tekrar Dene" butonu */}
						{error && (
							<div className='flex flex-col items-center justify-center mt-4 p-4 bg-red-100 border border-red-400 rounded-lg shadow-md'>
								<p className='text-4xl'>😢</p>
								<p className='text-red-600 font-semibold mt-2'>{error}</p>
								<button
									onClick={refetchEvents}
									className='mt-2 px-4 py-2 bg-red-500 text-white font-bold rounded-lg shadow-md hover:bg-red-600 transition'>
									🔄 Tekrar Dene
								</button>
							</div>
						)}

						{/* Doğum günü olayları */}
						{birthDayEvents?.length > 0 && (
							<div className='mt-4 animate-fadeIn'>
								<h2 className='text-xl font-bold text-center'>
									📜 Doğduğun Günün Olayları
								</h2>
								<ul className='list-disc pl-5 text-left'>
									{birthDayEvents.map((event, index) => (
										<li key={index} className='mt-1 text-gray-700'>
											<strong>{event.year}</strong> -{" "}
											{event.link ? (
												<a
													href={event.link}
													target='_blank'
													rel='noopener noreferrer'
													className='text-blue-600 hover:underline'>
													{event.text}
												</a>
											) : (
												event.text
											)}
										</li>
									))}
								</ul>
							</div>
						)}

						{/* Aynı gün doğan ünlüler */}
						{sameYearSameDayBirths?.length > 0 && (
							<div className='mt-4'>
								<h2 className='text-xl font-bold text-center'>
									🎂 Seninle Aynı Gün Doğan Ünlüler
								</h2>
								<ul className='list-disc pl-5 text-left'>
									{sameYearSameDayBirths.map((person, index) => (
										<li key={index} className='mt-1 text-gray-700'>
											<strong>{person.year}</strong> -{" "}
											{person.link ? (
												<a
													href={person.link}
													target='_blank'
													rel='noopener noreferrer'
													className='text-blue-600 hover:underline'>
													{person.text}
												</a>
											) : (
												person.text
											)}
										</li>
									))}
								</ul>
							</div>
						)}
					</div>
				)}
			</div>
			<Footer />
		</div>
	);
}
