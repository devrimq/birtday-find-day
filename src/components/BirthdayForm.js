import { useState } from "react";
import { FaBirthdayCake } from "react-icons/fa";

export default function BirthdayForm({ onSubmit }) {
	const [date, setDate] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		if (date) {
			onSubmit(date);
		}
	};

	return (
		<div className='card text-center'>
			<h2 className='text-xl font-bold mb-4 flex items-center justify-center gap-2'>
				<FaBirthdayCake size={24} className='text-secondary' /> Doğum Gününü Seç
			</h2>
			<form onSubmit={handleSubmit} className='flex flex-col gap-4'>
				<input
					className='border-2 p-3 text-lg w-full'
					type='date'
					value={date}
					onChange={(e) => setDate(e.target.value)}
				/>
				<button
					type='submit'
					className='w-full text-lg flex items-center justify-center gap-2'>
					<FaBirthdayCake size={18} />
					Hesapla
				</button>
			</form>
		</div>
	);
}
