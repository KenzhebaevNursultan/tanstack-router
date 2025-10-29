function CustomError() {
  throw new Error("Тестовая ошибка!");
  return <div>Этот текст никогда не покажется</div>;
}

export default CustomError;
