import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { ToolDefinition } from '../data/toolsRegistry';
import { CircleTone, DisplayCategory, getToolTone } from '../data/displayCategories';
import { ToolIcon } from './ToolIcon';
import { useSavedTools } from '../hooks/useSavedTools';

function toneClass(tone: CircleTone): string {
  if (tone === 'lime') return 'circle-3d-lime text-[#102A43]';
  if (tone === 'cyan') return 'circle-3d-cyan text-white';
  return 'circle-3d-blue text-white';
}

/**
 * Circular 3D Category Card — used identically on Homepage Carousel and Categories Directory
 */
export function CircularCategoryCard({
  category,
  toolCount,
  compact = false,
}: {
  category: DisplayCategory;
  toolCount: number;
  compact?: boolean;
}) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-3xl p-1"
    >
      <div
        className={`relative rounded-full flex flex-col items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.04] ${toneClass(
          category.tone
        )} ${compact ? 'w-[126px] h-[126px] sm:w-[138px] sm:h-[138px] p-3' : 'w-[144px] h-[144px] sm:w-[158px] sm:h-[158px] p-3.5'}`}
      >
        {/* Top glossy sheen */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[58%] h-[22%] rounded-full bg-white/35 blur-[2px] pointer-events-none"
        />
        <div
          className={`relative mb-1.5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${
            category.tone === 'lime' ? 'text-white drop-shadow-[0_2px_4px_rgba(63,98,18,0.45)]' : 'text-white drop-shadow-[0_3px_5px_rgba(3,69,121,0.4)]'
          }`}
        >
          <ToolIcon name={category.icon} className={compact ? 'w-8 h-8' : 'w-9 h-9 sm:w-10 sm:h-10'} />
        </div>
        <span
          className={`relative text-xs sm:text-[13px] font-extrabold leading-tight px-1 line-clamp-2 ${
            category.tone === 'lime' ? 'text-[#102A43]' : 'text-white drop-shadow-sm'
          }`}
        >
          {category.shortName}
        </span>
        <span
          className={`relative mt-0.5 text-[11px] font-bold font-num ${
            category.tone === 'lime' ? 'text-[#365314]' : 'text-[#E0F2FE]'
          }`}
        >
          ({toolCount} Tools)
        </span>
      </div>
      {!compact && (
        <p className="mt-3 text-xs text-[#486581] dark:text-[#9FC5E0] leading-snug max-w-[168px] line-clamp-2">
          {category.description}
        </p>
      )}
    </Link>
  );
}

/**
 * Circular 3D Individual Tool Card — used consistently across Categories, All Tools, Country pages, Featured & Saved
 */
export function CircularToolCard({
  tool,
  showRemoveButton = false,
}: {
  tool: ToolDefinition;
  showRemoveButton?: boolean;
}) {
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(tool.slug);
  const tone = getToolTone(tool);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(tool.slug);
  };

  return (
    <div className="group relative flex flex-col items-center text-center h-full">
      {/* Circular 3D Icon Orb + Heart Save button */}
      <div className="relative">
        <Link
          to={`/tools/${tool.slug}`}
          aria-label={`Open ${tool.name}`}
          className={`w-[118px] h-[118px] sm:w-[130px] sm:h-[130px] rounded-full flex flex-col items-center justify-center p-3 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${toneClass(
            tone
          )}`}
        >
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[56%] h-[22%] rounded-full bg-white/35 blur-[2px] pointer-events-none"
          />
          <ToolIcon
            name={tool.icon}
            className={`relative w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${
              tone === 'lime'
                ? 'text-white drop-shadow-[0_2px_4px_rgba(63,98,18,0.45)]'
                : 'text-white drop-shadow-[0_3px_5px_rgba(3,69,121,0.4)]'
            }`}
          />
          <span
            className={`relative mt-1.5 text-[10px] font-bold font-num ${
              tone === 'lime' ? 'text-[#365314]' : 'text-[#E0F2FE]'
            }`}
          >
            Tool #{String(tool.id).padStart(2, '0')}
          </span>
        </Link>

        <button
          type="button"
          onClick={handleToggle}
          aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name} to favourites`}
          title={saved ? 'Remove from Saved' : 'Save Tool'}
          className={`absolute -top-1 -right-1 w-8 h-8 rounded-full border-2 border-white dark:border-[#0F2940] flex items-center justify-center shadow-md transition-transform active:scale-90 cursor-pointer ${
            saved
              ? 'bg-[#84CC16] text-white'
              : 'bg-white dark:bg-[#0F2940] text-[#486581] dark:text-[#9FC5E0] hover:text-[#0284C7] dark:hover:text-[#67E8F9]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-white' : ''}`} />
        </button>
      </div>

      {/* Tool Title & Description directly underneath the circular orb */}
      <Link
        to={`/tools/${tool.slug}`}
        className="mt-3.5 flex-1 flex flex-col items-center px-1.5 max-w-[200px]"
      >
        <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#67E8F9] leading-snug transition-colors line-clamp-2">
          {tool.name}
        </h3>
        <p className="mt-1 text-xs text-[#486581] dark:text-[#9FC5E0] leading-relaxed line-clamp-2">
          {tool.shortDesc}
        </p>
      </Link>

      {showRemoveButton && (
        <button
          type="button"
          onClick={handleToggle}
          className="mt-2 text-xs font-semibold text-[#0369A1] dark:text-[#67E8F9] hover:underline cursor-pointer"
        >
          Remove
        </button>
      )}
    </div>
  );
}
