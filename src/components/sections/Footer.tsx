export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] pt-24 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#FF5A00] to-transparent opacity-30"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-bebas text-5xl tracking-widest text-white mb-6">
              BURGER<span className="text-[#FF5A00]">LAB</span>
            </h2>
            <p className="text-white/50 max-w-sm mb-8">
              Redefining the premium burger experience. Crafted for cravings, designed for the modern taste.
            </p>
            <div className="flex gap-4">
               {/* Social Icons Placeholder */}
               <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white hover:bg-[#FF5A00] transition-colors cursor-pointer border border-white/5">IG</div>
               <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white hover:bg-[#FF5A00] transition-colors cursor-pointer border border-white/5">TW</div>
               <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white hover:bg-[#FF5A00] transition-colors cursor-pointer border border-white/5">TT</div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Explore</h4>
            <ul className="flex flex-col gap-4 text-white/50">
              <li><a href="#menu" className="hover:text-[#FFB800] transition-colors">Menu</a></li>
              <li><a href="#build" className="hover:text-[#FFB800] transition-colors">Build Your Own</a></li>
              <li><a href="#reviews" className="hover:text-[#FFB800] transition-colors">Reviews</a></li>
              <li><a href="#reservation" className="hover:text-[#FFB800] transition-colors">Reservation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Locations</h4>
            <ul className="flex flex-col gap-6 text-white/50 text-sm">
              <li>
                <strong className="text-white block mb-1">Downtown Lab</strong>
                123 Burger Blvd, Food District<br/>
                NY 10001
              </li>
              <li>
                <strong className="text-white block mb-1">Westside Lab</strong>
                456 Artisan Ave, Hipster Town<br/>
                NY 10002
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Join the Club</h4>
            <p className="text-white/50 text-sm mb-4">Subscribe for exclusive secret menu drops and rewards.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-[#1A1A1A] text-white p-3 rounded-l-lg w-full focus:outline-none border border-white/5" />
              <button className="bg-[#FF5A00] text-white px-4 rounded-r-lg font-bold">Join</button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-white/30 text-sm">
          <p>&copy; {new Date().getFullYear()} BurgerLab. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
