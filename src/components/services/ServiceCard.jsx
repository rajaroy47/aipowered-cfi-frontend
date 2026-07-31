// src/components/services/ServiceCard.jsx

import { Link } from "react-router-dom";
import { FiStar, FiUsers, FiChevronRight, FiClock } from "react-icons/fi";

export const ServiceCard = ({ service, viewMode = 'grid' }) => {
  // If list view, return a different layout
  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex">
        <div className="w-48 h-48 flex-shrink-0 overflow-hidden">
          <img
            src={service.serviceImage || 'https://placehold.co/400x300?text=Service'}
            alt={service.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                {service.category}
              </span>
              {service.flags?.isPopular && (
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                  Popular
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              {service.name}
            </h3>
            <p className="text-sm text-slate-500 line-clamp-2">
              {service.shortDescription}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <FiStar className="text-yellow-400 text-sm fill-current" />
                {service.metrics?.rating || 5}
              </span>
              <span className="flex items-center gap-1">
                <FiUsers className="text-sm" />
                {service.metrics?.totalUsersServed || '0'}
              </span>
            </div>
            <Link
              to={`/service/${service.slug}`}
              className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:gap-2 transition-all"
            >
              View Details
              <FiChevronRight className="text-sm" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Default grid view
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.serviceImage || 'https://placehold.co/400x300?text=Service'}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://placehold.co/400x300?text=No+Image';
          }}
        />
        {service.flags?.isPopular && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
            Popular
          </span>
        )}
        {service.flags?.isNew && (
          <span className="absolute top-3 right-3 px-3 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-full">
            New
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
            {service.category || 'Service'}
          </span>
          <div className="flex items-center gap-1">
            <FiStar className="text-yellow-400 text-sm fill-current" />
            <span className="text-sm font-semibold">{service.metrics?.rating || 5}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
          {service.name}
        </h3>

        <p className="text-sm text-slate-500 line-clamp-2 mb-4">
          {service.shortDescription || 'No description available'}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <FiUsers className="text-sm" />
              {service.metrics?.totalUsersServed || '0'}
            </span>
            {service.sections && (
              <span className="flex items-center gap-1">
                <FiClock className="text-sm" />
                {service.sections.length} sections
              </span>
            )}
          </div>
          <Link
            to={`/service/${service.slug}`}
            className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:gap-2 transition-all"
          >
            View Details
            <FiChevronRight className="text-sm" />
          </Link>
        </div>
      </div>
    </div>
  );
};

// Also export as default for flexibility
export default ServiceCard;