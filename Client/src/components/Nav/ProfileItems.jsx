const ProfileItems = ({ profileItems, isMobile = false }) => {
  return (
    <div className={`flex ${isMobile ? "gap-4 text-lg items-center" : "gap-5"}`}>
      {profileItems.map(({ label, icon }) => (
        isMobile ? (
          <span key={label} className="" >{icon}</span>
        ) : (
          <div
            key={label}
            className="flex flex-col items-center justify-center text-xs font-bold  cursor-pointer  px-1"
          >
            <span className="text-lg">{icon}</span>
            <span>{  label}</span>
          </div>
        )
      ))}
    </div>
  );
};

export default ProfileItems;
