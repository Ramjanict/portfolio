import {
  RiCheckboxBlankCircleFill,
  RiCheckboxBlankCircleLine,
} from "react-icons/ri";

interface Props {
  className?: string;
  title?: string;
  description?: string;
  parentClass?: string;
  descriptionClass?: string;
}

const CommonHeader: React.FC<Props> = ({
  className = "",
  title,
  description,
  parentClass,
  descriptionClass,
}) => {
  return (
    <div className={parentClass}>
      <div className={`flex items-center gap-1.5 ${className} w`}>
        <span
          aria-hidden="true"
          className="relative inline-block size-6 shrink-0"
        >
          <RiCheckboxBlankCircleFill className="absolute bottom-0 right-0 size-5 text-[#ff6f61] dark:text-white " />
          <RiCheckboxBlankCircleLine className="absolute -right-1 top-0 z-10 size-5 text-[#1f1f33] dark:text-[#ff6f61]" />
        </span>

        {title && (
          <h3 className="text-2xl sm:text-3xl  md:text-4xl font-bold dark:text-foreground  text-[#1f1f33]">
            {title}
          </h3>
        )}
      </div>
      {description && (
        <p
          className={`${descriptionClass} text-sm sm:text-lg text-muted-foreground mt-2`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default CommonHeader;
