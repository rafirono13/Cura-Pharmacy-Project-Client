import React from 'react';
import Banner from './Banner';
import PageTitle from '../Common/PageTitle';

const Homepage = () => {
  return (
    <div className="space-y-12 md:space-y-24">
      <PageTitle title="Home" />
      {/* --- Banner Section --- */}
      <section>
        <Banner />
      </section>

      {/* --- Other Homepage Sections Go Here --- */}
      <section>
        <h2 className="text-center text-3xl font-bold">Category Section</h2>
        {/* Your category cards will go here */}
      </section>

      <section>
        <h2 className="text-center text-3xl font-bold">Discount Products</h2>
        {/* Your discount product slider will go here */}
      </section>
    </div>
  );
};

export default Homepage;
