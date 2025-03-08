export default function Footer() {
	return (
		<footer className='w-full bg-gray-800 text-white text-center py-6 mt-10'>
			<p className='text-sm'>
				© {new Date().getFullYear()} | Tasarım & Geliştirme:{" "}
				<strong>Devrim Sarıkaya</strong>
			</p>

			{/* Wikipedia Uyarısı */}
			<p className='text-xs mt-2 text-gray-300'>
				📌 Bu site Wikipedia API’den veri çekmektedir. Bilgilerin doğruluğunu
				Wikipedia üzerinden teyit edebilirsiniz.
			</p>

			{/* Sosyal Medya ve İletişim */}
			<div className='flex justify-center gap-4 mt-3'>
				<a
					href='https://github.com/devrimq'
					target='_blank'
					rel='noopener noreferrer'
					className='hover:text-gray-400 transition'>
					GitHub
				</a>
				<a
					href='https://x.com/devrimq'
					target='_blank'
					rel='noopener noreferrer'
					className='hover:text-gray-400 transition'>
					X
				</a>
				<a
					href='https://www.linkedin.com/in/devrim-sar%C4%B1kaya-647850282/'
					target='_blank'
					rel='noopener noreferrer'
					className='hover:text-gray-400 transition'>
					LinkedIn
				</a>
			</div>

			{/* İletişim Bilgileri */}
			<p className='text-xs mt-3 text-gray-300'>
				📩 İletişim:{" "}
				<a href='mailto:devrimq@gmail.com' className='hover:text-gray-400'>
					devrimq@gmail.com
				</a>
			</p>
		</footer>
	);
}
