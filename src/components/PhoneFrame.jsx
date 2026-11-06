// Scales to fit any viewport (height first, width follows the 390:844
// aspect ratio) so the frame — including the bottom nav — is always fully
// visible without the page itself needing to scroll.
export default function PhoneFrame({ children }) {
  return (
    <div
      className="relative bg-black rounded-[48px] p-3 shadow-2xl"
      style={{
        height: "min(844px, 92vh, calc(95vw * 844 / 390))",
        aspectRatio: "390 / 844",
        width: "auto",
        maxWidth: "95vw",
      }}
    >
      <div className="relative w-full h-full bg-gray-50 rounded-[36px] overflow-hidden flex flex-col">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
