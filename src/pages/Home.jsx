import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ListingCard from "../components/ListingCard";
import { getListings } from "../services/Listings.service";

export default function Home() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const items = await getListings();

        console.log("FRONTEND DATA:", items); // ✅ debug log

        setListings(items || []); // safety fallback
      } catch (error) {
        console.error("Error fetching listings:", error);
      }
    };

    fetchListings();
  }, []);

  return (
    <div>
      <Hero />

      <section style={styles.section}>
        <h2>Featured Listings</h2>

        <div style={styles.grid}>
          {listings.length === 0 ? (
            <p>No listings yet</p>
          ) : (
            listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

const styles = {
  section: {
    padding: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
};
