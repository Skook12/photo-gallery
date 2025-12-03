import Container from "../components/container";
import AlbumsFilter from "../contexts/album/components/albums-filter";
import PhotoList from "../contexts/photos/components/photos-list";

export default function PageHome() {
  return (
    <>
      <Container>
        <AlbumsFilter albums={[]} className="mb-9" loading />
        <PhotoList photos={[]} loading />
      </Container>
    </>
  );
}
