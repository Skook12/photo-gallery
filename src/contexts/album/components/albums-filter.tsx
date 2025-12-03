import type { Album } from "../models/album";
import Text from "../../../components/text";
import Button from "../../../components/button";
import type { ComponentProps } from "react";
import cx from "classnames";
import Skeleton from "../../../components/skeleton";

interface AlbumsFilterProps extends ComponentProps<"div"> {
  albums: Album[];
  loading?: boolean;
}

export default function AlbumsFilter({
  albums,
  loading,
  className,
  ...props
}: AlbumsFilterProps) {
  return (
    <div
      className={cx("flex items-center gap-3.5 overflow-x-auto", className)}
      {...props}
    >
      <Text>Álbums</Text>
      <div className="flex gap-3">
        {!loading ? (
          <>
            <Button variant="primary" size="sm" className="cursor-pointer">
              Todos
            </Button>
            {albums.map((item) => (
              <Button
                variant="ghost"
                size="sm"
                className="cursor-pointer"
                key={item.id}
              >
                {item.title}
              </Button>
            ))}
          </>
        ) : (
          Array.from({ length: 5 }).map((_, index) => (
            <Skeleton className="w-24 h-7" key={index} />
          ))
        )}
      </div>
    </div>
  );
}
