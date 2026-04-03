export default function AnnouncementBar() {
  return (
    <div className="bg-topbar text-white text-center py-2.5 px-4" role="banner">
      <p className="text-xs font-inter font-medium tracking-[0.15em] uppercase">
        Free delivery on orders
        <span className="mx-3 opacity-50">&bull;</span>
        New arrivals weekly
        <span className="mx-3 opacity-50">&bull;</span>
        WhatsApp ordering available
      </p>
    </div>
  );
}
