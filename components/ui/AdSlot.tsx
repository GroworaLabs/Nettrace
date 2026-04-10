interface AdSlotProps {
  slot?: string;
  format?: string;
}

export default function AdSlot({ slot = 'auto', format = 'horizontal' }: AdSlotProps) {
  return (
    <div className="ad-slot" data-ad-slot={slot} data-ad-format={format}>
      Advertisement
    </div>
  );
}
