export default function HeroVideoComponent() {
  return (
    <section className="w-full h-screen overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://wlbs-crm.s3.ap-south-1.amazonaws.com/vogueshots/public/assets/videos/enclosed_header_2.mp4" type="video/mp4" />
      </video>
    </section>
  );
}