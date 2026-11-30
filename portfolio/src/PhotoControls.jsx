function PhotoControls({ onNext, onPrevious, onColor, onBlackAndWhite }) {
  return (
    <p>
      <button onClick={onPrevious}>Previous Photo</button>
      <button onClick={onNext}>Next Photo</button>
      <button onClick={onColor}>Color</button>
      <button onClick={onBlackAndWhite}>Black and White</button>
    </p>
  );
}

export default PhotoControls;
