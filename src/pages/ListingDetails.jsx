import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function ListingDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await api.get(`/listings/${id}`);
        // console.log("LISTING DATA:", res.data);
        setListing(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchListing();
  }, [id]);

  if (!listing) return <p>Loading...</p>;

  const mainImage =
    listing.photos && listing.photos.length > 0
      ? listing.photos[0].url
      : "https://picsum.photos/600/400";

  return (
    <div style={styles.container}>
      <div style={styles.layout}>
        {/* LEFT: Image */}
        <div style={styles.imageSection}>
          <img src={mainImage} alt={listing.title} style={styles.mainImage} />

          {/* thumbnails */}
          <div style={styles.gallery}>
            {listing.photos?.map((photo) => (
              <img
                key={photo.id}
                src={photo.url}
                alt=""
                style={styles.thumbnail}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Info */}
        <div style={styles.infoSection}>
          <h1>{listing.title}</h1>

          <p style={styles.price}>${listing.price_monthly} / month</p>

          <p>{listing.city}</p>

          <p style={styles.description}>{listing.description}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "auto",
  },

  price: {
    color: "#2563eb",
    fontWeight: "bold",
    fontSize: "20px",
  },

  description: {
    marginTop: "20px",
    lineHeight: "1.6",
  },
  layout: {
    display: "flex",
    gap: "40px",
  },

  imageSection: {
    flex: 1,
  },

  infoSection: {
    flex: 1,
  },

  mainImage: {
    width: "100%",
    height: "350px",
    objectFit: "cover",
    borderRadius: "10px",
  },

  gallery: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  thumbnail: {
    width: "80px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
