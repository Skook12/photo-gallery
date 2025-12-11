import { toast } from "sonner";
import { api } from "../../../helpers/api";
import { useQueryClient } from "@tanstack/react-query";

export default function usePhotoAlbum() {
  const queryClient = useQueryClient();
  async function managePhotoOnAlbum(photoId: string, albumsIds: string[]) {
    try {
      await api.put(`/photos/${photoId}/albums`, {
        albumsIds,
      });
      queryClient.invalidateQueries({ queryKey: ["photo", photoId] });
      queryClient.invalidateQueries({ queryKey: ["photo"] });

      toast.success("Álbums atualizados para a foto");
    } catch (error) {
      toast.error("Erro ao gerenciar albums da foto");
    }
  }
  return {
    managePhotoOnAlbum,
  };
}
