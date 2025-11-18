import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './policy.module.css';

export default function Term_and_conditions() {
  return (
    <Container fluid className="mb-3">
      <Row className="mt-5 ml-2">
        <Col xs="12" className="mb-3">
          <h3>TERMS {'&'} CONDITIONS FOR CUSTOMERS </h3>{' '}
        </Col>
        <Col xs="12" className="mb-3">
          <h4>INTRODUCTION</h4>
          <p>
            This page (together with our Cookies Policy) sets out the terms and conditions ("Terms") on which infinity Limited ("we", "our"
            or "infinity"), provide access to our website www.infinity.com and any infinity mobile application through which you make an
            Order (together, "the Platform"). Please read these Terms carefully before ordering any products through, the Platform. By
            ordering products through the Platform (whether now or in the future), you agree to be bound by these Terms. Use of the
            Platforms is also subject to these Terms.
          </p>
          <p>
            We reserve the right to change these Terms from time to time by changing them on this page. These Terms are only in the English
            language.
          </p>
          <p>Use of your personal information submitted via the Platforms is governed by our Privacy Policy and Cookies Policy.</p>
          <p>
            By accessing any part of the Platform, you indicate that you accept these Terms. If you do not accept these Website Terms, you
            should leave this Platform immediately, and you will not be able to order any goods or services through the Platform
          </p>
        </Col>
        <Col xs="12" className="mb-3">
          <h4>PURPOSE</h4>
          <p>
            The purpose of our Service is to provide a simple and convenient service to you, linking you to the vendors we partner with
            ("Vendor") allowing you to order goods and services from them. infinity acts as an agent on behalf of the Vendor when it
            presents Products to you and concludes any order you make. Once you have placed an order, your Order will be delivered to you by
            infinity ("infinity Delivery") or Vendor from whom you ordered.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Descriptions and prices of products</h4>
          <p>
            All prices are expressed inclusive of any VAT payable unless otherwise stated. The price of a product does not include the
            delivery charge, which will depend on the delivery method you choose and will be added during checkout.
          </p>
          <p>
            Every effort is made to ensure that prices shown for products are correct when the products are added onto the Platform. If, by
            mistake, we have under-priced a product, we will not be obliged to supply that product to you at the stated price, provided that
            we notify you before we dispatch the product to you. In those circumstances, we reserve the right to cancel your order. In the
            event we cancel your order, we will notify you and give you a full refund on any amount already paid for that product.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>SERVICE AVAILABILITY</h4>
          <p>infinity’s service is available from our Vendors throughout the United Kingdom.</p>
          <p>infinity will provide the Platform for the purchase of the following goods and services (collectively as “Products) –</p>
          <ol type="I">
            <li>
              <p>Fast Food (Takeaway)</p>
            </li>

            <li>
              <p>Groceries</p>
            </li>
            <li>
              <p>Clothing & Accessories</p>
            </li>
            <li>
              <p>Hair, Beauty & Cosmetics</p>
            </li>
            <li>
              <p>Art, Stationary & Literature</p>
            </li>
            <li>
              <p>Wholesale</p>
            </li>
            <li>
              <p>Custom Pick Up Service - customers or users can request infinity Riders to pick up and drop off items for them.</p>
            </li>
            <p>
              Please note that for Groceries and Fast Food services, each Vendor has a prescribed Delivery Area. This is to ensure that
              their Products reach your door when they are at their best. If you live outside the delivery areas, a message will appear on
              screen notifying you that ordering online will not be possible. We do not accept orders from individuals to a post code in
              which we do not have a Vendor.
            </p>

            <p>
              The hours will vary depending on local trading conditions and the availability of our Vendor. Please click on the relevant
              link to view the menus on our Service, and then click on your chosen menu which will provide you with the option to submit
              your order to your chosen Vendor.
            </p>
          </ol>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>ORDERS</h4>
          <p>
            When you place an order through our Platform, it will be sent to the Vendor to confirm their acceptance. The sale is concluded
            when the Vendor accepts your order (“Confirmed Order”), and at that point we will send you an email or app notification on
            behalf of the Vendor thanking you for your order and confirming it has been received and accepted (the "Confirmation Email").
          </p>
          <p>
            You will act on your own behalf and not for any other person when you place an order with us. The contract for the supply of any
            Products you order through us will be between you and the Vendor and will only be formed when you have been sent the
            Confirmation Email by us.
          </p>
          <p>
            Please ensure that you have given us a correct email address as this is how we will communicate with you about your Order.
            Please also ensure that you provide an accurate address and telephone number to ensure that your Order arrives at the correct
            location.
          </p>
          <p>
            For Fast food and Groceries Orders if you do not open the door or respond to phone correspondence within 10 minutes of your
            Delivery driver physically reaching your address, the driver may leave the premises, and you will be charged for the Product.
            infinity seeks to provide a quality service and will be the first to contact in the event that there is a problem with your
            Product either in regard to food quality and/or temperature. We do monitor our Vendors very closely and it is of utmost
            importance to us that they comply with our standards and help us to maintain our reputation. You can let us know if you have any
            comments relating to our Vendors or in respect of the Products or Delivery by emailing or calling us or contacting us about your
            order through our Platform.
          </p>

          <p>All Products are subject to availability.</p>
        </Col>
        <Col className="mb-3">
          <h3>ORDER ISSUES</h3>
        </Col>
        <Col xs="12" className="mb-3">
          <h4>Where an item from your order is missing</h4>
          <p>
            We may have sent your items in separate parcels so please check your emails to see if any of your items will be arriving
            separately. If your order has been sent in different parcels, then each delivery note will tell you the items you can expect to
            find inside. Please check the delivery notes from each part of your order to make sure you're not missing anything.~6+
          </p>
          <p>
            If an item is missing, please contact our customer service team with the order number and the missing item's name and number. We
            will resolve the issue for you as quickly as we can.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Cancelling an order after its been placed </h4>
          <p>
            There are varying time limits in which you can cancel your order dependent on the Product ordered and which delivery option
            chosen:
          </p>

          <ol type="I">
            <li>
              <p>
                <span> Fast Food - </span> orders cannot be cancelled once the order has been confirmed.
              </p>
            </li>
            <li>
              <p>
                {' '}
                <span>Groceries - </span>orders cannot be cancelled once the order has been confirmed..
              </p>
            </li>
            <li>
              <p>
                {' '}
                <span>Clothing & Accessories – </span>orders cannot be cancelled once the order has been confirmed.
              </p>
            </li>
            <li>
              <p>
                {' '}
                <span>Art, Stationary & Literature -</span> orders cannot be cancelled once the order has been confirmed.
              </p>
            </li>
            <li>
              <p>
                {' '}
                <span>Hair, Beauty & Cosmetics - </span>orders cannot be cancelled once the order has been confirmed.
              </p>
            </li>
            <li>
              <p>
                {' '}
                <span>Wholesale - </span>orders cannot be cancelled once the order has been confirmed.
              </p>
            </li>
            <li>
              <p>
                {' '}
                <span>Custom Pick Up Service -</span> Requests can't be cancelled after the driver has accepted the order.
              </p>
            </li>
          </ol>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>ALLERGEN INFORMATION</h4>
          <p>
            Our Vendors may use nuts in the preparation of certain Products. Please check with our Vendors prior to ordering if you have an
            allergy. infinity cannot guarantee that any of the Products sold by our Vendors are free of allergens.
          </p>
        </Col>

        <Col xs="12">
          <h4>SALE OF ALCOHOL</h4>
          <p>
            Persons placing an order for alcohol must be aged 18 or over. Alcoholic beverages can only be sold and delivered to persons aged
            18 or over. infinity operates an age verification system whereby customers who are lucky enough not to look 25 or over, will be
            asked by the Delivery driver to provide proof of age to show that they are aged 18 or over. By placing an order that includes
            alcohol, you confirm that you are at least 18 years old. The Delivery driver may refuse to deliver any alcohol to any person who
            does not appear, or cannot prove they are, aged 18 or over. The Delivery driver may also refuse to deliver any alcohol to any
            person who is, or appears to be, under the influence of either alcohol or drugs.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>DELIVERY</h4>
          <p>
            Our aim is to ensure you get the best delivery service possible. Unfortunately, things do not always go to plan and factors,
            such as traffic conditions and weather, may occasionally prevent us, or our Vendors from achieving our targets in this regard.
            We will do our best to ensure that your Order is delivered by the time specified in the email and webpage. The timing of your
            order is determined by taking into account the number of orders and the circumstances being faced by the Vendor at that time.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Delivery options</h4>
          <p>For all food orders (Groceries and Fast food) the following options will be available:</p>
          <ol type="I">
            <li>
              <p>
                {' '}
                <span>Express Delivery –</span> within at least 60 minutes of completing your order.
              </p>
            </li>
            <li>
              <p>
                <span>Pre Order - </span> Order will be confirmed and delivered when Vendor is open for business. Customers will be notified
                before proceeding to pre-order.
              </p>
            </li>
          </ol>
          <p>For all products excluding Food delivery, the following options maybe available:</p>
          <ol type="I">
            <li>
              <p>
                {' '}
                <span>Standard delivery – </span>takes 3-5 business days.
              </p>
            </li>
            <li>
              <p>
                <span> Next Day Delivery – </span>to qualify for this, Orders must be placed before 18:00 the day before.
              </p>
            </li>
          </ol>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Fulfilment</h4>
          <p>
            Product deliveries may be fulfilled by a trusted third-party supplier in person or who sends deliveries via DPD, Royal Mail,
            MyHermes, UK Mail.
          </p>
          <p>For Groceries and Fast-food delivery, orders will be fulfilled by independent Riders or Drivers hired by infinity.</p>
        </Col>

        <Col xs="12">
          <h4>Changes to/ cancellation of delivery</h4>
          <p>Once your order has been dispatched, we cannot change the delivery address or date, nor cancel the order.</p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>PRICE AND PAYMENT</h4>
          <p>
            The price of any Products will be listed on our Platform. The prices will include VAT and will vary between each Vendor you are
            buying from. Prices are liable to change at any time, but changes will not affect orders in respect of which you have been
            presented with in the Confirmation Email. In the case of an obvious pricing mistake, we will notify you as soon as we can about
            the pricing issue. You may be able to cancel your order once we notify you. Despite our best efforts, some of the Products
            listed on the Platform may be incorrectly priced. The relevant Vendor will normally verify prices as part of the order process..
          </p>
          <p>
            Payment for all Orders can be made by credit or debit card through the Platform. Once your order has been confirmed your credit
            or debit card will have been authorised and the amount marked for payment. Payment is made directly to infinity acting as agent
            on behalf of the Vendor only. We are authorised by our Vendor to accept payment on their behalf and payment of the price of any
            Order to us will discharge your obligations to pay such price to the Vendor. All payments are processed by Stripe. Where cash
            payment is possible, this will be made clear on our Service before you place your order.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>RETURNS & REFUNDS</h4>
          <p>This section applies to everything you buy from infinity.</p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Where you have changed your mind</h4>
          <p>
            hould you change your mind, please return the product with your proof of purchase, within 15 days from the day you receive the
            goods (the cancellation period) and we’ll happily offer a refund.
          </p>
          <p>Please be aware if you do change your mind, some products have different return time limits and exceptions.</p>
          <ul>
            <li>
              <p> We do not refund for fast food dishes and perishable groceries where the Vendor has confirmed your order </p>
            </li>
            <li>
              <p>We ask that perishable food items such as groceries are returned within their use by date.</p>
            </li>
            <li>
              <p>
                We do not accept change of mind returns on: certain products due to health and hygiene reasons (such as underwear, earrings
                if unsealed after delivery) or personalised items
              </p>
            </li>
            <li>
              <p>We also ask that clothing be returned unworn and as sold, in a saleable condition and with all tags still in place.</p>
            </li>
          </ul>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Faulty or damaged products</h4>
          <p>
            In the event that a delivery or an item within it is defective or damaged enough to compromise its use, please respond to the
            order confirmation email with details of the issue, including:
          </p>

          <ul>
            <li>
              <p>Product information (name, weight etc)</p>
            </li>
            <li>
              <p>Purchase information (location and date of purchase)</p>
            </li>
            <li>
              <p>Description of damage (brief description)</p>
            </li>
            <li>
              <p>Photograph of damage (close-up photograph of the damage for easy inspection)</p>
            </li>
            <li>
              <p>
                Should we concur that the delivery is sufficiently damaged or defective, we will provide you with further instruction. In
                some cases, this will involve returning the product to us, in others, we will send you a replacement product.
              </p>
            </li>
          </ul>
          <p>
            We do our best to make sure everything works perfectly, but if it doesn’t, our customer services team are here to help. You can
            reach them on contact@myinifinitybasket.com or +922045110926.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Returning an item sold</h4>
          <p>
            This section applies whether you are returning items because you have changed your mind or because the item is faulty or
            damaged. For details on the cost of returning items, please see below.
          </p>

          <ol>
            <li>
              <p>
                Collection - If your item came by courier, we can arrange for a courier to collect it. Please call our customer services
                team on +922045110926 to tell us when you would like it collected. Please note that this option is not available for
                perishable products.
              </p>
            </li>
            <li>
              <p>By post - Please follow these 5 steps to return your item:</p>

              <ol>
                <li>
                  <p>
                    You'll have received a returns form with your purchase. Please fill out the reason for your return and enclose it in the
                    parcel. We need this to process your return.
                  </p>
                </li>
                <li>
                  <p>Please carefully repack the item in the original packaging if you have it and securely seal the parcel.</p>
                </li>
                <li>
                  <p>If your box or bag is damaged and can’t be reused, please pack your items securely in alternative packaging.</p>
                </li>
                <li>
                  <p>Please take the item to the post office. You will bear the cost of return</p>
                </li>
                <li>
                  <p>
                    For all returns - We ask that you let us have any tabs, labels and accessories and please package all goods securely.
                    Any flat pack items should be fully dismantled before packaging.
                  </p>
                </li>
              </ol>
            </li>
          </ol>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>Receiving your refund</h4>
          <p>We will refund your money in the same way you paid for your product.</p>
          <p>
            By credit or debit card - Your money will go back onto the same card. Allow 3-5 working days for the refund to show in your
            account
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>OUR LIABILITY</h4>
          <p>
            To the extent permitted by law, infinity provides the Platform and content on an "as-is" and "as available" basis and we make no
            representation or warranty of any kind, express or implied, regarding the content or availability of the Platform, or that it
            will be timely or error-free or that defects will be corrected. Subject as provided below, neither infinity nor any Vendor shall
            have any liability to you for any direct, indirect, special or consequential losses or damages arising in contract, tort
            (including negligence) or otherwise arising from your use of or your inability to use the Platform. In the event that infinity
            or the Vendor is found to be liable to you our total aggregate liability is limited to the purchase price of the Products you
            have paid for in your order. This does not exclude or limit in any way infinity's or any Vendor's liability for any matter for
            which it would be illegal for us or it to exclude, or attempt to exclude, our or its liability, including liability for death or
            personal injury caused by negligence or for fraud or fraudulent misrepresentation
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>EVENTS OUTSIDE OUR CONTROL</h4>
          <p>
            No party shall be liable to the other for any delay or non-performance of its obligations under these terms arising from any
            cause beyond its control including, without limitation, any of the following: act of God, governmental act, war, fire, flood,
            explosion or civil commotion. For the avoidance of doubt, nothing in this clause 12 shall excuse the Customer from any payment
            obligations under these terms.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>NO AGENCY</h4>
          <p>
            Nothing in these terms is intended to constitute infinity as your agent or authorise infinity to enter into any commitments for
            or on your behalf.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>WAIVER</h4>
          <p>
            Neither you, infinity nor the Vendor shall be responsible to others for any delay or non-performance of its obligations under
            this agreement arising from any cause beyond its control including, without limitation, any of the following: act of God,
            governmental act, war, fire, flood, explosion or civil commotion.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>SEVERABILITY</h4>
          <p>
            If any provision of these terms is judged to be illegal or unenforceable, the continuation in full force and effect of the
            remainder of the provisions shall not be prejudiced.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>ENTIRE AGREEMENT</h4>
          <p>
            These terms contain the whole agreement between the parties relating to its subject matter and supersede all prior agreements,
            arrangements and understandings between the parties relating to that subject matter.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>OUR RIGHT TO VARY THESE TERMS AND CONDITIONS</h4>
          <p>
            infinity may revise these terms of use at any time by amending this page. You are expected to check this page from time to time
            to take notice of any changes we make, as they are binding on you.
          </p>
        </Col>

        <Col xs="12" className="mb-3">
          <h4>LAW AND JURISDICTION</h4>
          <p>
            The English courts will have jurisdiction over any claim arising from, or related to, any use of our Services. These terms and
            any dispute or claim arising out of or in connection with them or their subject matter or formation (including non-contractual
            disputes or claims) shall be governed by and construed in accordance with the law of England and Wales.
          </p>
        </Col>
      </Row>
    </Container>
  );
}
