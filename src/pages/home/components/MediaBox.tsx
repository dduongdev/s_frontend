import { Media } from "../entities/media.entity";
import "./MediaBox.css";
import clsx from "clsx";
import { getOrientation } from "../../../helpers/media.helper";
import React, { useState } from "react";

interface MediaBoxProps {
    medias: Media[];
    className?: string;
}

function MediaBox({ medias, className }: MediaBoxProps) {
    const [fourthLoaded, setFourthLoaded] = useState(false);

    if (!medias || medias.length === 0) return null;

    const sortedMedias = [...medias].sort((a, b) => a.order - b.order);

    if (sortedMedias.length === 1) {
        return (
            <div className={clsx("media-box media-box--1-items", className)}>
                {renderMedia({ media: sortedMedias[0] })}
            </div>
        );
    }

    if (sortedMedias.length === 2) {
        return (
            <div className={clsx("media-box media-box--2-items", className)}>
                {sortedMedias.map((media) => (
                    <React.Fragment key={media.id}>
                        {renderMedia({ media: media })}
                    </React.Fragment>
                ))}
            </div>
        );
    }

    const firstMedia = sortedMedias[0];
    const firstOrientation = getOrientation(firstMedia);

    const secondToThirthMedias = sortedMedias.slice(1, 3);

    const fourthMedia = sortedMedias.at(3);

    return (
        <div
            className={clsx(
                "media-box",
                "media-box--multi",
                `media-box--first-${firstOrientation.toLowerCase()}`,
                className
            )}
        >
            <div className="media-box__first">
                {renderMedia({ media: firstMedia })}
            </div>

            <div className="media-box__rest">
                {secondToThirthMedias.map((media) => (
                    <React.Fragment key={media.id}>
                        {renderMedia({ media: media })}
                    </React.Fragment>
                ))}

                {
                    fourthMedia ?
                        <div className="media-box__fourth-media-wrapper">
                            {renderMedia({ media: fourthMedia, onLoaded: () => setFourthLoaded(true) })}
                            {
                                fourthLoaded && sortedMedias.length > 4 ?
                                    <div className="media-box__has-more-overlay">
                                        {`+${sortedMedias.length - 4}`}
                                    </div>
                                    : ""
                            }
                        </div>
                        : ""
                }
            </div>


        </div>
    );
}

function renderMedia({ media, onLoaded }: { media: Media, onLoaded?: () => void }) {
    switch (media.type) {
        case "IMAGE":
            return (
                <img
                    key={media.id}
                    className="media-box__item"
                    src={media.url}
                    alt=""
                    onLoad={() => onLoaded?.()}
                />
            );
        case "VIDEO":
            return (
                <video
                    key={media.id}
                    className="media-box__item"
                    src={media.url}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedData={() => onLoaded?.()}
                />
            );
        default:
            return null;
    }
}

export default MediaBox;
