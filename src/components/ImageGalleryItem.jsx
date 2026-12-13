export default function ImageGalleryItem({image, onImageClick}) {
  return (
    <li className="ImageGalleryItem">
      <img
        className="ImageGalleryItem-image"
        src={image.webformatURL}
        alt=""
        onClick={() => onImageClick(image.largeImageURL)}
      />
    </li>
  )
}
