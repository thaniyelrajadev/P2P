import React, { forwardRef } from "react";
import {
  REEL,
  Cell,
  QcType,
  StickerHeader,
  StickerFooter,
  UNITS,
  clean,
  num,
  withUnit,
  absoluteUrl,
} from "./stickerShared.js";

/**
 * Reel Sticker (100mm x 120mm, portrait)
 * data: { reelNo, product, gsm, order, customer, sizeA, sizeB, orderType,
 *         weight, outerDiameter, location, zone, qcType }   qcType = Prime | Mix | Stock lot
 */
const ReelSticker = forwardRef(({ data, logoSrc }, ref) => {
  const reelNo = clean(data?.reelNo);
  const product = clean(data?.product);
  const order = clean(data?.order);
  const customer = clean(data?.customer);
  const gsm = num(data?.gsm);
  const orderType = clean(data?.orderType);
  const sizeA = withUnit(data?.sizeA, UNITS.size);
  const sizeB = withUnit(data?.sizeB, UNITS.size);
  const weight = withUnit(data?.weight, UNITS.weight);
  const outerDia = withUnit(data?.outerDiameter, UNITS.diameter);
  const location = clean(data?.location);
  const zone = clean(data?.zone);
  const qcType = clean(data?.qcType);

  const barcodeValue = reelNo !== "-" ? reelNo : order !== "-" ? order : "";

  const qrValue = [
    `REEL:${reelNo}`,
    `PRODUCT:${product}`,
    `GSM:${gsm}`,
    `ORDER:${order}`,
    `CUSTOMER:${customer}`,
    `SIZE A:${sizeA}`,
    `SIZE B:${sizeB}`,
    `ORDER TYPE:${orderType}`,
    `WEIGHT:${weight}`,
    `OD:${outerDia}`,
    `LOCATION:${location}`,
    `ZONE:${zone}`,
    `QC:${qcType}`,
  ].join("|");

  return (
    <div ref={ref} style={REEL.sticker}>
      <div style={REEL.frame}>
        <StickerHeader logoUrl={absoluteUrl(logoSrc)} title="REEL STICKER" s={REEL} />

        <div style={REEL.grid}>
          <Cell label="Product" value={product} big span s={REEL} />
          <Cell label="Order" value={order} divider s={REEL} />
          <Cell label="Customer" value={customer} s={REEL} />
          <Cell label="GSM" value={gsm} divider s={REEL} />
          <Cell label="Order type" value={orderType} s={REEL} />
          <Cell label="Size A" value={sizeA} divider s={REEL} />
          <Cell label="Size B" value={sizeB} s={REEL} />
          <Cell label="Weight" value={weight} divider s={REEL} />
          <Cell label="Outer diameter" value={outerDia} s={REEL} />
          <Cell label="Location" value={location} divider s={REEL} />
          <Cell label="Zone" value={zone} s={REEL} />
          <Cell label="QC type" span s={REEL}>
            <QcType value={qcType} s={REEL} />
          </Cell>
        </div>

        <StickerFooter qrValue={qrValue} barcodeValue={barcodeValue} s={REEL} />
      </div>
    </div>
  );
});

ReelSticker.displayName = "ReelSticker";
export default ReelSticker;
