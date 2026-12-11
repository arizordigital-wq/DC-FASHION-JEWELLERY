import {useStore} from '../context/StoreContext';

export function AnnouncementBar() {
  const {storeConfig} = useStore();

  return (
    <div className="w-full bg-[#351421] text-white">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-center px-4 text-center">
        <p className="truncate text-[11px] font-medium tracking-[0.1em] uppercase sm:text-xs">
          {storeConfig.announcementMessage}
        </p>
      </div>
    </div>
  );
}
