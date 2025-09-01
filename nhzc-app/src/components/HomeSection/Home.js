import { useState } from "react";
import ImageSlider from "./Slider";
import { MdOutlineRefresh } from "react-icons/md";
import "./index.css";
import ProductDetails from "../FinalSection/FinalProductSection";

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="Home-Section">
      <div className="Product-Image-Section">
        <ImageSlider />
        <div className="Additional-Image">
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756633832/58ba0e08b79f094a810ba8be738fe894f88476a2_tns2dz.png"
            className="Image-1"
            alt="Product-Detail-1"
          />
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756634197/cec78d557ced4a60a13cf1970145ab31c50a91f5_gedw9g.png"
            alt="product-detail-1"
            className="Image-1"
          />
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756635015/89125da6a431c8638008df0699a0659969008765_koffni.jpg"
            alt="Product-Detail-3"
            className="Image-2"
          />
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756635308/fa92b02e035d7f44a3b6c424e8d30e41f82a30ce_p7nhnn.png"
            alt="Additonal-Image-4"
            className="Image-1"
          />
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756635562/5083dbf10b1310f93fb627c024ace1751e4e1dff_f4jogf.png"
            alt="Additional-5"
            className="Image-1"
          />
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756635793/fe5dbfcfe027ae1e7e36e7d174edd37c3ca0b9d0_gg1csk.png"
            alt="additional-6"
            className="Image-1"
          />
          <img
            src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756635915/d625e2acb74e9990ead5626314b86c7ace643f33_h7xlft.png"
            alt="additonal-7"
            className="Image-1"
          />
        </div>
      </div>
      <div className="Product-Detail-Section">
        <div className="Head-Box">
          <h1 className="Product-Name">Manuka Honey</h1>
          <p className="UMF-Grade">
            UMF <span className="grade">24+</span>
          </p>
          <p className="UMF-Grade">
            MGO <span className="grade">1122+</span>
          </p>
        </div>
        <div>
          <div className="popover-container">
            <button onClick={() => setIsOpen(!isOpen)} className="Modal-Button">
              What is UMF and MGO?
            </button>

            {isOpen && (
              <div className="popover">
                <div className="section">
                  <strong>UMF</strong> is the strength and purity rating of
                  Manuka honey.
                  <div
                    style={{ marginTop: "8px", display: "flex", gap: "12px" }}
                  >
                    <div>
                      <span style={{ color: "#ff5722" }}>10+</span>
                      <div className="color-line color-10"></div>
                    </div>
                    <div>
                      <span style={{ color: "#f44336" }}>15+</span>
                      <div className="color-line color-15"></div>
                    </div>
                    <div>
                      <span style={{ color: "#9c27b0" }}>20+</span>
                      <div className="color-line color-20"></div>
                    </div>
                    <div>
                      <span style={{ color: "#673ab7" }}>24+</span>
                      <div className="color-line color-24"></div>
                    </div>
                    <div>
                      <span style={{ color: "#03a9f4" }}>26+</span>
                      <div className="color-line color-26"></div>
                    </div>
                    <div>
                      <span style={{ color: "#4caf50" }}>28+</span>
                      <div className="color-line color-28"></div>
                    </div>
                    <div>
                      <span style={{ color: "#8bc34a" }}>30+</span>
                      <div className="color-line color-30"></div>
                    </div>
                  </div>
                </div>

                <div className="section">
                  <strong>MGO</strong> gives Manuka honey its antibacterial
                  strength.
                  <div
                    style={{ marginTop: "8px", display: "flex", gap: "12px" }}
                  >
                    <div>
                      <span style={{ color: "#ff9800" }}>263+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#ff9800" }}
                      ></div>
                    </div>
                    <div>
                      <span style={{ color: "#e91e63" }}>514+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#e91e63" }}
                      ></div>
                    </div>
                    <div>
                      <span style={{ color: "#9c27b0" }}>829+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#9c27b0" }}
                      ></div>
                    </div>
                    <div>
                      <span style={{ color: "#673ab7" }}>1122+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#673ab7" }}
                      ></div>
                    </div>
                    <div>
                      <span style={{ color: "#03a9f4" }}>1282+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#03a9f4" }}
                      ></div>
                    </div>
                    <div>
                      <span style={{ color: "#4caf50" }}>1450+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#4caf50" }}
                      ></div>
                    </div>
                    <div>
                      <span style={{ color: "#8bc34a" }}>1620+</span>
                      <div
                        className="color-line"
                        style={{ backgroundColor: "#8bc34a" }}
                      ></div>
                    </div>
                  </div>
                </div>

                <button className="closeBtn" onClick={() => setIsOpen(false)}>
                  Close
                </button>
              </div>
            )}
          </div>
          <dl className="description">
            <dt className="descrip-title">The Optimiser</dt>
            <dd className="descrip-part">
              For those times in life when quality comes first. This pure UMF™
              24+ Manuka Honey is powerfully active, sourced from wild and
              rugged locations around Aotearoa New Zealand and great for almost
              all uses. It has a full, delicious flavour and your body will love
              you for it.
            </dd>
          </dl>
          <div className="product-certifications">
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756658795/091bee2154df16d16ed70217774440bf225f2900_t34mzb.png"
              className="certify-Image"
              alt="product-certification"
            />
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756658754/783e7711502694fd9e1b70bbd66f02804411f849_j8bvac.png"
              className="certify-Image"
              alt="product-certification"
            />
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756658754/b70a6f585ec0a964285e98003337d6ec3752867c_drtmvr.png"
              className="certify-Image"
              alt="product-certification"
            />
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756658753/8c97517d9ebbd3a76cb0f638e2c795fd65e3a277_qzuxcd.png"
              className="certify-Image"
              alt="product-certification"
            />
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756658754/2c2fd2a45d55be2cd951d8759843038f01211cd5_oxecqw.png"
              className="certify-Image"
              alt="product-certification"
            />
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756658753/4988d44823061da38da9b65e1479dcdbc959917d_md1ppl.png"
              className="certify-Image"
              alt="product-certification"
            />
          </div>
          <div className="Choose-The-Product-Section">
            <p className="option-head">Size (Select One)</p>
            <p className="option-head">Variant: 125g | 4.4oz</p>
            <div className="quantity-section">
              <img
                src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756659887/8d93649b099c59282802fa91e97511eef4488f59_qmkxjh.png"
                alt="quantity-section"
                className="bottle-image"
              />
              <img
                src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756659887/200507dc6ca527981f47be16abbf956084e04dbd_xjxrkq.png"
                alt="quantity-section"
                className="bottle-image"
              />
              <img
                src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756659881/d07b7562a11ef9ede254e5ffddc9a19e57a99608_otdilr.png"
                alt="quantity-section"
                className="bottle-image"
              />

              <img
                src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756659880/7de1f09601655c832d5893519fdcced0e555d0c4_jsvvbt.png"
                alt="quantity-section"
                className="bottle-image"
              />
              <img
                src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756659880/7de1f09601655c832d5893519fdcced0e555d0c4_jsvvbt.png"
                alt="quantity-section"
                className="bottle-image"
              />
              <img
                src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756659881/58c66a54fbac705a9aec08ed66696b0281f25e4a_dh8hmx.png"
                alt="quantity-section"
                className="bottle-image"
              />
            </div>
          </div>

          <div className="price-section">
            <p className="option-head">PAYMENT OPTIONS (SELECT ONE)</p>
            <div className="offer-section">
              <div className="offer-with-sub">
                <p className="price-caption">One-time purchase</p>
                <p className="price">$55.88 USD</p>
              </div>
              <div
                className="offer-with-sub"
                style={{ backgroundColor: "transparent", color: "#000000" }}
              >
                <p className="price-caption price-subcription">
                  Subscribe & save 20%
                </p>
                <p className="price">$44.70 USD</p>
              </div>
              <p className="subcription-caption">
                <span className="loader">
                  <MdOutlineRefresh />
                </span>
                What is a Subscription?
              </p>
            </div>
          </div>
          <div className="quantity-cart">
            <p className="option-head">SELECT QUANTITY</p>
            <div className="buttons">
              <div className="quantity-button-container">
                <button className="quantity-button">-</button>
                <p className="item-quantity">1</p>
                <button className="quantity-button">+</button>
              </div>
              <button className="Add-to-cart">ADD TO CART</button>
            </div>
          </div>
          <div className="Bundle-container">
            <div className="bundle-header">
              <button className="arrow-btn">&#10094; {/* Left arrow */}</button>
              <h3>Beauty Bundle</h3>
              <button className="arrow-btn">
                &#10095; {/* Right arrow */}
              </button>
            </div>
            <div className="bundle-set">
              <div className="bundle-option-container">
                <div className="bundle-options">
                  <div className="bundle-options-container">
                    <div className="options-tab">
                      <img
                        src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756663115/327394c3fd8ec3ec3d902b06fa874c76353a27e5_hjedmu.png"
                        alt="bundleOption"
                        className="bundle-image"
                      />
                      <p className="bundle-title-image">UMF 20+</p>
                      <select className="select-option">
                        <option className="quantity-option" selected>
                          250g
                        </option>
                        <option className="quantity-option">500g</option>
                      </select>
                    </div>
                  </div>
                  <p style={{ margin: "9px" }}>+</p>
                  <div className="bundle-options-container">
                    <div className="options-tab">
                      <img
                        src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756663115/327394c3fd8ec3ec3d902b06fa874c76353a27e5_hjedmu.png"
                        alt="bundleOption"
                        className="bundle-image"
                      />
                      <p className="bundle-title-image">UMF 20+</p>
                      <select className="select-option">
                        <option className="quantity-option" selected>
                          250g
                        </option>
                        <option className="quantity-option">500g</option>
                      </select>
                    </div>
                  </div>
                  <p style={{ margin: "9px" }}>+</p>
                  <div className="bundle-options-container">
                    <div className="options-tab">
                      <img
                        src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756663115/327394c3fd8ec3ec3d902b06fa874c76353a27e5_hjedmu.png"
                        alt="bundleOption"
                        className="bundle-image"
                      />
                      <p className="bundle-title-image">UMF 20+</p>
                      <select className="select-option">
                        <option className="quantity-option" selected>
                          250g
                        </option>
                        <option className="quantity-option">500g</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bundle-price-container">
                <p
                  className="bundle-price"
                  style={{ width: "auto", fontWeight: "bold" }}
                >
                  <span
                    style={{
                      textDecoration: "line-through",
                      fontWeight: "normal",
                      marginRight: "5px",
                    }}
                  >
                    $478.75 USD
                  </span>
                  $430.88 USD
                  <span
                    style={{
                      color: "green",
                      fontWeight: "normal",
                      marginLeft: "5px",
                    }}
                  >
                    Save10%
                  </span>
                </p>
                <button className="add-bundle-cart">ADD BUNDLE TO CART</button>
              </div>
            </div>
          </div>
          <ProductDetails />
        </div>
      </div>
    </div>
  );
};

export default Home;
