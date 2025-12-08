import Container from "../components/container";
import AlbumsFilter from "../contexts/album/components/albums-filter";
import useAlbums from "../contexts/album/hooks/use-albums";
import PhotoList from "../contexts/photos/components/photos-list";
import usePhotos from "../contexts/photos/hooks/use-photos";

export default function PageHome() {
  const { albums, isLoadingAlbums } = useAlbums();
  const { photos, isLoadingPhotos } = usePhotos();
  return (
    <>
      <Container>
        <AlbumsFilter
          albums={albums}
          className="mb-9"
          loading={isLoadingAlbums}
        />
        <PhotoList photos={photos} loading={isLoadingPhotos} />
      </Container>
    </>
  );
}
