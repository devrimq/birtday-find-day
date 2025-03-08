import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Header() {
	return (
		<header className='w-full bg-gray-700 text-white py-4 shadow-md'>
			<div className='container mx-auto flex justify-between items-center px-6'>
				{/* Sol Tarafta Başlık */}
				<h1 className='text-lg font-bold flex items-center gap-2'>
					🎉 Doğum Günü Bilgi Uygulaması
				</h1>

				{/* Sağ Tarafta Sosyal Medya Bağlantıları */}
				<div className='flex gap-4'>
					<a
						href='https://github.com/devrimq'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-gray-400 transition'>
						<FaGithub size={20} />
					</a>
					<a
						href='https://x.com/devrimq'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-gray-400 transition'>
						<FaTwitter size={20} />
					</a>
					<a
						href='https://www.linkedin.com/in/devrim-sarıkaya-647850282/'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-gray-400 transition'>
						<FaLinkedin size={20} />
					</a>
				</div>
			</div>
		</header>
	);
}
