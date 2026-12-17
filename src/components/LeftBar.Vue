<script setup lang="ts">
import DataWithTitle from './DataWithTitle.vue'
import News from './News.vue'
import List from './List.vue'
</script>

<template>
  <div class="list-group p-1">
    <DataWithTitle title="Каталог">
      <a href="#" class="border-0 list-group-item list-group-item-action d-flex align-items-center">
        <img src="/images/left-bar/new-nav.jpg" alt="Новинки" class="me-2" style="width: 30px; height: 30px; object-fit: contain;">
        Новинки
      </a>
      <a href="#" class="border-0 list-group-item list-group-item-action d-flex align-items-center">
        <img src="/images/left-bar/lider-nav.jpg" alt="Лидеры продаж" class="me-2" style="width: 30px; height: 30px; object-fit: contain;">
        Лидеры продаж
      </a>
      <a href="#" class="border-0 list-group-item list-group-item-action d-flex align-items-center">
        <img src="/images/left-bar/sale-nav.jpg" alt="Распродажа" class="me-2" style="width: 30px; height: 30px; object-fit: contain;">
        Распродажа
      </a>
      <a href="#" class="fw-bold left-main list-group-item list-group-item-action">
        Туры
      </a>
    </DataWithTitle>

    <ul class="tour-list">
      <li>
        <a href="#" class="link-dark link-underline link-underline-opacity-0">Адыгея</a>
        <ul class="sub-list">
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Горные маршруты</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Термальные источники</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Водопады</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Пещеры</a></li>
        </ul>
      </li>
      <li>
        <a href="#" class="link-dark link-underline link-underline-opacity-0">Алтай</a>
        <ul class="sub-list">
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Чуйский тракт</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Телецкое озеро</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Гора Белуха</a></li>
        </ul>
      </li>
      <li>
        <a href="#" class="link-dark link-underline link-underline-opacity-0">Байкал</a>
        <ul class="sub-list">
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Остров Ольхон</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Листвянка</a></li>
          <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Бухта Песчаная</a></li>
        </ul>
      </li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Владивосток</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Камчатка</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Карелия</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Сахалин</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Калининград</a></li>
    </ul>

    <div class="list-group border-white border-bottom">
      <p><span class="fs-5">Контакты:</span></p>
      <p>
        <span class="fw-bold">Телефон:</span><br/>
        <span class="fs-4 fw-bold">8 (800) 555-35-35</span><br/>
      </p>
      <p class="fw-normal">
        <span class="fw-bold">Режим работы:</span><br/>
        Будние дни:<br/>
        с 9:00 до 18:00<br />
        Суббота, Воскресенье:<br/>
        выходные<br/>
      </p>
    </div>

    <News/>

    <List title="Способы оплаты">
      <ul class="info-list">
        <li><a href="#" class="link-secondary">Наличный расчёт</a></li>
        <li><a href="#" class="link-secondary">Пластиковой картой</a></li>
        <li><a href="#" class="link-secondary">Кредит</a></li>
        <li><a href="#" class="link-secondary">Рассчитать кредит</a></li>
        <li><a href="#" class="link-secondary">Безналичный расчёт</a></li>
      </ul>
    </List>

    <List title="Доставка">
      <ul class="info-list">
        <li><a href="#" class="link-secondary">Почта России</a></li>
        <li><a href="#" class="link-secondary">Курьерская служба</a></li>
      </ul>
    </List>

    <List title="Информация для вас">
      <ul class="info-list">
        <li><a href="#" class="link-secondary">Гарантия</a></li>
        <li><a href="#" class="link-secondary">Как выбрать тур</a></li>
        <li><a href="#" class="link-secondary">Отмена и возврат</a></li>
        <li><a href="#" class="link-secondary">Акции и спецпредложения</a></li>
        <li><a href="#" class="link-secondary">Условия бронирования</a></li>
      </ul>
    </List>
  </div>
</template>

<style>
.list-group, .list-group-item { background-color: #f7f7f7 !important; }
.list-group { margin-left: 15px !important; }
.left-main { background: #f8fafb url('/images/menu-bg.jpg') 100% 70% !important; color: #ffffff !important; }
.tour-list { list-style-type: disc; padding-left: 25px; margin: 10px 0; }
.tour-list > li { margin-bottom: 8px; }
.tour-list > li > a { font-weight: 600; font-size: 15px; }
.sub-list { list-style-type: circle; padding-left: 20px; margin-top: 5px; }
.sub-list li { margin-bottom: 3px; }
.sub-list li a { font-weight: 400 !important; font-size: 14px; }
.info-list { list-style: none; padding-left: 10px; margin: 10px 0 0 0; }
.info-list li { margin-bottom: 5px; font-size: 14px; }
.info-list li::before { content: '- '; color: #666; }
.info-list li a { text-decoration: none; }
.info-list li a:hover { text-decoration: underline; }
</style>