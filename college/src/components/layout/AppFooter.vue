<template>
  <footer class="footer">
    <div class="container footer__inner">
      <section class="footer__brand">
        <RouterLink to="/" class="footer__logo">cyber</RouterLink>
        <p>
          We are a residential interior design firm located in Portland. Our boutique-studio
          offers more than
        </p>
        <div class="footer__socials" aria-label="Social links">
          <a href="#" aria-label="Twitter">♥</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="TikTok">♪</a>
          <a href="#" aria-label="YouTube">▶</a>
        </div>
      </section>

      <section>
        <h2>Services</h2>
        <ul>
          <li><a href="#">Bonus program</a></li>
          <li><a href="#">Gift cards</a></li>
          <li><a href="#">Credit and payment</a></li>
          <li><a href="#">Service contracts</a></li>
          <li><a href="#">Non-cash account</a></li>
          <li><a href="#">Payment</a></li>
        </ul>
      </section>

      <section>
        <h2>Assistance to the buyer</h2>
        <ul>
          <li><a href="#">Find an order</a></li>
          <li><a href="#">Terms of delivery</a></li>
          <li><a href="#">Exchange and return of goods</a></li>
          <li><a href="#">Guarantee</a></li>
          <li><a href="#">Frequently asked questions</a></li>
          <li><a href="#">Terms of use of the site</a></li>
        </ul>
      </section>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #000;
  color: #fff;
  padding: 104px 0 96px;
}

.footer__inner {
  display: grid;
  grid-template-columns: minmax(240px, 390px) 1fr 1fr;
  gap: 90px;
}

.footer__logo {
  display: inline-block;
  margin-bottom: 24px;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  text-decoration: none;
}

.footer p {
  margin: 0 0 80px;
  color: #cfcfcf;
  line-height: 1.7;
}

.footer h2 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 600;
}

.footer ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer a {
  color: #cfcfcf;
  text-decoration: none;
  font-size: 14px;
}

.footer a:hover {
  color: #fff;
}

.footer__socials {
  display: flex;
  align-items: center;
  gap: 34px;
}

@media (max-width: 840px) {
  .footer {
    padding: 64px 0;
  }

  .footer__inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .footer p {
    margin-bottom: 32px;
  }
}
</style>
