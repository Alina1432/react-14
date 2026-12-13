import { Component } from 'react'
import './styles.css'
import Searchbar from './components/Searchbar'
import ImageGallery from './components/ImageGallery'
import Loader from './components/Loader'
import Button from './components/Button'
import Modal from './components/Modal'

const API_KEY = "56742122-124f13b28372e0831c12f125d"

export default class App extends Component {
  state = {
    images: [],
    query: '',
    page: 1,
    loading: false,
    modalImage: ''
  }

  searchImages = (query, page) => {
    this.setState({loading: true})

    fetch(`https://pixabay.com/api/?key=${API_KEY}&q=${encodeURIComponent(query)}&image_type=photo&orientation=horizontal&per_page=12&page=${page}`)
      .then(response => response.json())
      .then(data => {
        this.setState(prevState => ({
          images: page === 1
            ? data.hits
            : [...prevState.images, ...data.hits]
        }))
      })
      .catch(error => console.log(error))
      .finally(() => {
        this.setState({loading: false})
      })
  }

  handleSearch = (query) => {
    this.setState({
      query: query,
      page: 1,
      images: []
    })

    this.searchImages(query, 1)
  }

  handleLoadMore = () => {
    const page = this.state.page + 1

    this.setState({page: page})

    this.searchImages(this.state.query, page)
  }

  openModal = (image) => {
    this.setState({modalImage: image})
  }

  closeModal = () => {
    this.setState({modalImage: ''})
  }

  render() {
    const {images, loading, modalImage} = this.state

    return (
      <div className="App">
        <Searchbar onSubmit={this.handleSearch} />

        <ImageGallery
          images={images}
          onImageClick={this.openModal}
        />

        {loading && <Loader />}

        {images.length > 0 && !loading && (
          <Button onClick={this.handleLoadMore} />
        )}

        {modalImage && (
          <Modal
            image={modalImage}
            onClose={this.closeModal}
          />
        )}
      </div>
    )
  }
}
