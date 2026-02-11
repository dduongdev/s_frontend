import './PostCard.css';
import { IoIosHeartEmpty } from "react-icons/io";
import { FaRegComment } from "react-icons/fa6";
import { IoShareOutline } from "react-icons/io5";
import { FaEllipsisH } from "react-icons/fa";
import { transformToShortenedTime } from '../../../transformers/time.transformer';
import { transformToShorttenedDisplayedNumber } from '../../../transformers/number.transformer';
import MediaBox from './MediaBox';

function PostCard({ post }) {
    return <>
        <div className="post-card">
            <div className='post-card__author-avatar-wrapper'>
                <img className="post-card__author-avatar" src={post.authorAvatarUrl} alt="Author Avatar" />
            </div>
            <p className='post-card__author-name'>{post.authorName} <span className="post-card__created-at">{transformToShortenedTime(post.createdAt)}</span></p>
            <p className='post-card__author-username'>@{post.authorUsername}</p>
            <p className='post-card__content'>{post.content}</p>
            <div className='post-card__actions'>
                <button>
                    <IoIosHeartEmpty />
                    {
                        post.reactionsCount != 0 ? <span className="post-card__count">{transformToShorttenedDisplayedNumber(post.reactionsCount)}</span> : ""
                    }
                </button>
                <button>
                    <FaRegComment />
                    {
                        post.commentsCount != 0 ? <span className="post-card__count">{transformToShorttenedDisplayedNumber(post.commentsCount)}</span> : ""
                    }
                </button>
                <button>
                    <IoShareOutline />
                    {
                        post.sharesCount != 0 ? <span className="post-card__count">{transformToShorttenedDisplayedNumber(post.sharesCount)}</span> : ""
                    }
                </button>
            </div>
            <button className='post-card__more-options'>
                <FaEllipsisH />
            </button>
            <MediaBox className={"post-card__media-box"} medias={post.medias} />
        </div>
    </>
}

export default PostCard