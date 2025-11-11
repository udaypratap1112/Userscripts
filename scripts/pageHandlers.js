 function clickElement(selector) {
  const el = document.querySelector(selector);
  if (el) {
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, view: window });
    el.dispatchEvent(event);
  } else {
    console.warn(`Element not found: ${selector}`);
  }
}

function setInputValue(selector, inputValue) {
  try {
    const element = document.querySelector(selector);
    if (!element) {
      console.warn(`No element found for selector: ${selector}`);
      return false;
    }

    const previousValue = element.value;

    // Get native setter from the prototype
    const prototype = Object.getPrototypeOf(element);
    const valueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;

    if (valueSetter) {
      valueSetter.call(element, inputValue);
    } else {
      element.value = inputValue;
    }

    // For React tracking (must be before input event)
    const tracker = element._valueTracker;
    if (tracker) tracker.setValue(previousValue);

    // Dispatch events
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));

    return true;
  } catch (error) {
    console.error('Error setting input value:', error);
    return false;
  }
}


function setSelectValue(selector, value) {
  const el = document.querySelector(selector);
  if (!el || el.tagName.toUpperCase() !== "SELECT") {
    console.warn(`Select element not found or invalid: ${selector}`);
    return false;
  }

  const searchValue = value.trim().toLowerCase();
  const options = Array.from(el.options);
  const matchedOption = options.find(
    opt =>
      opt.value.toLowerCase() === searchValue ||
      opt.text.toLowerCase() === searchValue
  );

  if (!matchedOption) {
    console.warn(`Value "${value}" not found for: ${selector}`);
    return false;
  }


  // Set new value
  el.value = matchedOption.value;


  el.dispatchEvent(new Event("change", { bubbles: true }));

  return true;
}


export {clickElement,setInputValue,setSelectValue}