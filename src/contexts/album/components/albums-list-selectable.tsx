import type { Photo } from "../../photos/models/photo";
import type { Album } from "../models/album";
import Text from "../../../components/text";
import InputCheckbox from "../../../components/input-checkbox";
import Divider from "../../../components/divider";
import Skeleton from "../../../components/skeleton";
import usePhotoAlbum from "../../photos/hooks/use-photos-albums";
import { useTransition } from "react";

interface AlbumsListSelectableProps {
  loading?: boolean;
  albums: Album[] | undefined;
  photo: Photo;
}

export default function AlbumsListSelectable({
  albums,
  loading,
  photo,
}: AlbumsListSelectableProps) {
  const { managePhotoOnAlbum } = usePhotoAlbum();
  const [isUpdatingPhoto, setIsUpdatingPhoto] = useTransition();
  function isChecked(albumId: string) {
    return photo?.albums?.some((album) => album.id === albumId);
  }

  function handlePhotoOnAlbums(albumId: string) {
    let albumIds = [];
    if (isChecked(albumId)) {
      albumIds = photo.albums
        .filter((album) => album.id !== albumId)
        .map((album) => album.id);
    } else {
      albumIds = [...photo.albums.map((album) => album.id), albumId];
    }
    setIsUpdatingPhoto(async () => {
      await managePhotoOnAlbum(photo.id, albumIds);
    });
  }

  return (
    <ul className="flex flex-col gap-4">
      {!loading &&
        albums &&
        albums?.length > 0 &&
        albums?.map((item, index) => (
          <li key={item.id}>
            <div className="flex items-center justify-between gap-1">
              <Text variant="paragraph-large" className="truncate">
                {item.title}
              </Text>
              <InputCheckbox
                defaultChecked={isChecked(item.id)}
                onChange={() => handlePhotoOnAlbums(item.id)}
                disabled={isUpdatingPhoto}
              />
            </div>
            {index !== albums.length - 1 && <Divider className="mt-4" />}
          </li>
        ))}
      {loading &&
        Array.from({ length: 5 }).map((_, index) => (
          <li key={`albums-list-${index}`}>
            <Skeleton className="h-[2.5rem]" />
          </li>
        ))}
    </ul>
  );
}
