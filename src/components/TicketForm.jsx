import { useForm } from "react-hook-form";

function TicketForm({ onAdd }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    shouldUnregister: true,
    defaultValues: { title: "", category: "", priority: "", description: "" },
  });

  const category = watch("category");

  function onSubmit(data) {
    onAdd(data);
    reset();
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="form__title">Yeni Destek Talebi</h2>

      <label className="form__label" htmlFor="title">Talep Başlığı *</label>
      <input
        id="title"
        className={errors.title ? "form__input form__input--error" : "form__input"}
        placeholder="Sorununuzu kısaca özetleyin... (min. 5 karakter)"
        {...register("title", {
          required: "Talep başlığı zorunludur",
          minLength: { value: 5, message: "Talep başlığı en az 5 karakter olmalıdır" },
          maxLength: { value: 80, message: "Talep başlığı en fazla 80 karakter olabilir" },
        })}
      />
      {errors.title && <p className="form__error">{errors.title.message}</p>}

      <label className="form__label" htmlFor="category">Kategori *</label>
      <select
        id="category"
        className={errors.category ? "form__input form__input--error" : "form__input"}
        {...register("category", { required: "Kategori seçmelisiniz" })}
      >
        <option value="">Kategori seçin</option>
        <option value="Teknik Destek">Teknik Destek</option>
        <option value="Ödeme Sorunu">Ödeme Sorunu</option>
        <option value="Hesap İşlemleri">Hesap İşlemleri</option>
        <option value="Diğer">Diğer</option>
      </select>
      {errors.category && <p className="form__error">{errors.category.message}</p>}

      {category === "Ödeme Sorunu" && (
        <div className="form__conditional">
          <label className="form__label" htmlFor="orderNumber">Sipariş Numarası *</label>
          <input
            id="orderNumber"
            className={errors.orderNumber ? "form__input form__input--error" : "form__input"}
            placeholder="SIP-1024"
            {...register("orderNumber", {
              required: "Sipariş numarası zorunludur",
              minLength: { value: 6, message: "Sipariş numarası en az 6 karakter olmalıdır" },
            })}
          />
          {errors.orderNumber && <p className="form__error">{errors.orderNumber.message}</p>}
        </div>
      )}

      <label className="form__label" htmlFor="priority">Öncelik Seviyesi *</label>
      <select
        id="priority"
        className={errors.priority ? "form__input form__input--error" : "form__input"}
        {...register("priority", { required: "Öncelik seçmelisiniz" })}
      >
        <option value="">Öncelik seçin</option>
        <option value="Düşük">Düşük</option>
        <option value="Orta">Orta</option>
        <option value="Acil">Acil</option>
      </select>
      {errors.priority && <p className="form__error">{errors.priority.message}</p>}

      <label className="form__label" htmlFor="description">Açıklama *</label>
      <textarea
        id="description"
        rows="4"
        className={errors.description ? "form__input form__input--error" : "form__input"}
        placeholder="Yaşadığınız sorunu detaylıca açıklayınız... (min. 15 karakter)"
        {...register("description", {
          required: "Açıklama zorunludur",
          minLength: { value: 15, message: "Açıklama en az 15 karakter olmalıdır" },
        })}
      />
      {errors.description && <p className="form__error">{errors.description.message}</p>}

      <button className="form__button" type="submit">Talep Oluştur →</button>
    </form>
  );
}

export default TicketForm;