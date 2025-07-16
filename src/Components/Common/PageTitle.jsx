import React from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * A reusable component to dynamically set the document title.
 * @param {{title: string}} props - The props object.
 * @param {string} props.title - The title to set for the page.
 * @returns {JSX.Element}
 */
const PageTitle = ({ title }) => {
  return (
    <Helmet>
      {/* The <title> tag in the document's <head> will be updated to this value. */}
      <title>Cura | {title}</title>
    </Helmet>
  );
};

export default PageTitle;
