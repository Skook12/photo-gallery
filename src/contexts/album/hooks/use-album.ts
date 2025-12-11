import { toast } from "sonner";
import type { AlbumNewFormSchema } from "../schemas";
import type { Album } from "../models/album";
import { api } from "../../../helpers/api";
import { useQueryClient } from "@tanstack/react-query";
import usePhotos from "../../photos/hooks/use-photos";
import usePhotoAlbum from "../../photos/hooks/use-photos-albums";

export default function useAlbum() {
  const queryClient = useQueryClient();
  const { photos } = usePhotos();
  const { managePhotoOnAlbum } = usePhotoAlbum();
  async function createAlbum(payload: AlbumNewFormSchema) {
    try {
      const { data: album } = await api.post<Album>("/albums", {
        title: payload.title,
      });

      if (payload.photoIds && payload.photoIds.length > 0) {
        await Promise.all(
          payload.photoIds.map((photoId) => {
            const photoAlbumsIds =
              photos
                .find((photo) => photo.id === photoId)
                ?.albums?.map((album) => album.id) || [];
            return managePhotoOnAlbum(photoId, [...photoAlbumsIds, album.id]);
          })
        );
      }

      queryClient.invalidateQueries({ queryKey: ["albums"] });
      queryClient.invalidateQueries({ queryKey: ["photos"] });
      toast.success("Álbum criado com sucesso");
    } catch (error) {
      toast.error("Erro ao criar álbum");
      throw error;
    }
  }

  return {
    createAlbum,
  };
}
