/* eslint-disable */
import React from "react";
import {Col, Container, Row} from "react-bootstrap";
import Line from "../common/line";

export default function MobileApp() {
    const openLink = (link) => {
        window.open(link);
    };
    return (
        <>
            <Container
                fluid
                className="mt-2"
                style={{
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    backgroundImage: `url(
             "/assets/images/bg_dish.png"
            )`,
                }}
            >
                <Row className="align-items-sm-center mx-sm-5 px-sm-5">
                    <Col sm="7">
                        <Col sm="12">
                            <Col xs="3" sm="auto" className="h4  downloadApp">
                                Download app
                                <Line></Line>
                            </Col>

                            <Col xs="9" sm="auto" className="py-2 DMSans-Lights">

                                Easily book, change, or cancel orders on the go<br/> Think of it as peace of mind in the
                                palm of your hand
                                <br/> <b>Search ‘infinity’ on the App Store or Google Play</b>
                            </Col>

                            <Row>
                                <Col xs="6" sm="6" md="auto" className="px-4 py-2 ">
                                    <button
                                        style={{backgroundColor: "white", padding: "0"}}
                                        type="button"
                                        onClick={() =>
                                            openLink(
                                                "https://play.google.com/store/apps/details?id=apps.infinity.user"
                                            )
                                        }
                                    >
                                        <img style={{height: '58px'}}
                                            alt="Google play button"
                                            className="img-fluid"
                                            src="/assets/images/google_play.svg"
                                        ></img>
                                    </button>
                                </Col>
                                <Col xs="6" sm="6" md="auto" className="px-4 py-2 text-sm-left">
                                    <button
                                        style={{backgroundColor: "white" , padding: "0"}}
                                        type="button"
                                        onClick={() =>
                                            openLink("https://apps.apple.com/us/app/id1434037334")
                                        }
                                    >
                                        <img style={{height: '58px'}}
                                            alt="Apple store button"
                                            className="img-fluid"
                                            src="/assets/images/app_store.svg"
                                        ></img>
                                    </button>
                                </Col>
                            </Row>
                        </Col>
                    </Col>
                    <Col sm="5">
                        {
                            <img
                                alt="mobile"
                                className="img-fluid"
                                src="/assets/images/mobile_mockup.png"
                                width="512px"
                                height="564px"
                            ></img>
                        }
                    </Col>
                </Row>
            </Container>
        </>
    );
}
