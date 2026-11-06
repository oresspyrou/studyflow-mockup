export default function PhoneFrame({ children }) {
  return (
    <div className="relative w-[390px] h-[844px] bg-black rounded-[48px] p-3 shadow-2xl">
      <div className="relative w-full h-full bg-gray-50 rounded-[36px] overflow-hidden flex flex-col">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
