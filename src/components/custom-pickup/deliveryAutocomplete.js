import React, { useContext, useEffect } from 'react';
import usePlaceAutoComplete, { getGeocode, getLatLng } from 'use-places-autocomplete';
import { Combobox, ComboboxInput, ComboboxPopover, ComboboxList, ComboboxOption } from '@reach/combobox';
import { AppContext } from '../../global';
export default function DeliveryAutocomplete({ tempAddress }) {
  const { global, setGlobal } = useContext(AppContext);
  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
    clearSuggestions,
  } = usePlaceAutoComplete({
    debounce: 300,
  });

  useEffect(() => {
    if (tempAddress) {
      setValue(tempAddress, false);
      clearSuggestions();
    }
  }, []);

  const handleSelect = async (val, type) => {
    console.log(val);
    setValue(val, false);
    try {
      const result = await getGeocode({ address: val });
      const { lat, lng } = await getLatLng(result[0]);

      setGlobal({ ...global, deliveryAcLat: lat, deliveryAcLng: lng, deliveryAcFullAddress: val });
    } catch (err) {
      console.log(err);
    }
  };
  const handleInput = (e) => {
    setValue(e.target.value);
  };
  return (
    <div>
      <Combobox onSelect={handleSelect} aria-labelledby="demo">
        <ComboboxInput
          value={value}
          placeholder="Delivery address"
          name="pickup"
          onChange={handleInput}
          disabled={!ready}
          className="cusotm-ac field"
        />
        <ComboboxPopover>
          <ComboboxList className="cusotm-ac">
            {status === 'OK' && data.map(({ place_id, description }) => <ComboboxOption key={place_id} value={description} />)}
          </ComboboxList>
        </ComboboxPopover>
      </Combobox>
    </div>
  );
}
