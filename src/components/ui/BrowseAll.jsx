import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

// Closed by default, but the links are always in the HTML so search engines can
// reach every page, not only the ones on the first page of a paginated grid.
const BrowseAll = ({ title, groups }) => (
  <details className="group mt-12 bg-white rounded-2xl border border-gray-200">
    <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-semibold text-gray-900">
      {title}
      <Icon name="ChevronDown" size={20} className="text-gray-500 transition-transform group-open:rotate-180" />
    </summary>
    <div className="px-5 pb-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {groups.map((group) => (
        <section key={group.name}>
          <h3 className="font-semibold text-gray-900 mb-3">{group.name}</h3>
          <ul className="space-y-2 text-sm">
            {group.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-gray-600 hover:text-emerald-700">{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </details>
);

export default BrowseAll;
