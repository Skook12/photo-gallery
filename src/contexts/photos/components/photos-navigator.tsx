import type { ComponentProps } from "react";
import Skeleton from "../../../components/skeleton";
import ButtonIcon from "../../../components/button-icon";
import ArrowLeftIcon from "../../../assets/icons/chevron-left.svg?react";
import ArrowRightIcon from "../../../assets/icons/chevron-right.svg?react";
import cx from "classnames";
import { useNavigate } from "react-router";

interface PhotosNavigatorProps extends ComponentProps<"div"> {
  previousPhotoId?: string;
  nextPhotoId?: string;
  loading?: boolean;
}

export default function PhotosNavigator({
  className,
  previousPhotoId,
  nextPhotoId,
  loading,
  ...props
}: PhotosNavigatorProps) {
  const navigate = useNavigate();
  return (
    <div className={cx("flex gap-2", className)} {...props}>
      {!loading ? (
        <>
          <ButtonIcon
            icon={ArrowLeftIcon}
            variant="secondary"
            disabled={!previousPhotoId}
            onClick={() => navigate(`/photo/${previousPhotoId}`)}
          />
          <ButtonIcon
            icon={ArrowRightIcon}
            variant="secondary"
            disabled={!nextPhotoId}
            onClick={() => navigate(`/photo/${nextPhotoId}`)}
          >
            Proxima Imagem
          </ButtonIcon>
        </>
      ) : (
        <>
          <Skeleton className="w-10 h-10" />
          <Skeleton className="w-20 h-10" />
        </>
      )}
    </div>
  );
}
