(function(f){if(typeof exports==="object"&&typeof module!=="undefined"){module.exports=f()}else if(typeof define==="function"&&define.amd){define([],f)}else{var g;if(typeof window!=="undefined"){g=window}else if(typeof global!=="undefined"){g=global}else if(typeof self!=="undefined"){g=self}else{g=this}g.Tribute = f()}})(function(){var define,module,exports;return (function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _utils = _interopRequireDefault(require("./utils"));

var _TributeEvents = _interopRequireDefault(require("./TributeEvents"));

var _TributeMenuEvents = _interopRequireDefault(require("./TributeMenuEvents"));

var _TributeRange = _interopRequireDefault(require("./TributeRange"));

var _TributeSearch = _interopRequireDefault(require("./TributeSearch"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var Tribute =
/*#__PURE__*/
function () {
  function Tribute(_ref) {
    var _this = this;

    var _ref$values = _ref.values,
        values = _ref$values === void 0 ? null : _ref$values,
        _ref$iframe = _ref.iframe,
        iframe = _ref$iframe === void 0 ? null : _ref$iframe,
        _ref$selectClass = _ref.selectClass,
        selectClass = _ref$selectClass === void 0 ? "highlight" : _ref$selectClass,
        _ref$trigger = _ref.trigger,
        trigger = _ref$trigger === void 0 ? "@" : _ref$trigger,
        _ref$autocompleteMode = _ref.autocompleteMode,
        autocompleteMode = _ref$autocompleteMode === void 0 ? false : _ref$autocompleteMode,
        _ref$selectTemplate = _ref.selectTemplate,
        selectTemplate = _ref$selectTemplate === void 0 ? null : _ref$selectTemplate,
        _ref$menuItemTemplate = _ref.menuItemTemplate,
        menuItemTemplate = _ref$menuItemTemplate === void 0 ? null : _ref$menuItemTemplate,
        _ref$lookup = _ref.lookup,
        lookup = _ref$lookup === void 0 ? "key" : _ref$lookup,
        _ref$fillAttr = _ref.fillAttr,
        fillAttr = _ref$fillAttr === void 0 ? "value" : _ref$fillAttr,
        _ref$collection = _ref.collection,
        collection = _ref$collection === void 0 ? null : _ref$collection,
        _ref$menuContainer = _ref.menuContainer,
        menuContainer = _ref$menuContainer === void 0 ? null : _ref$menuContainer,
        _ref$scrollContainer = _ref.scrollContainer,
        scrollContainer = _ref$scrollContainer === void 0 ? null : _ref$scrollContainer,
        _ref$noMatchTemplate = _ref.noMatchTemplate,
        noMatchTemplate = _ref$noMatchTemplate === void 0 ? null : _ref$noMatchTemplate,
        _ref$headerTemplate = _ref.headerTemplate,
        headerTemplate = _ref$headerTemplate === void 0 ? null : _ref$headerTemplate,
        _ref$requireLeadingSp = _ref.requireLeadingSpace,
        requireLeadingSpace = _ref$requireLeadingSp === void 0 ? true : _ref$requireLeadingSp,
        _ref$allowSpaces = _ref.allowSpaces,
        allowSpaces = _ref$allowSpaces === void 0 ? false : _ref$allowSpaces,
        _ref$replaceTextSuffi = _ref.replaceTextSuffix,
        replaceTextSuffix = _ref$replaceTextSuffi === void 0 ? null : _ref$replaceTextSuffi,
        _ref$positionMenu = _ref.positionMenu,
        positionMenu = _ref$positionMenu === void 0 ? true : _ref$positionMenu,
        _ref$spaceSelectsMatc = _ref.spaceSelectsMatch,
        spaceSelectsMatch = _ref$spaceSelectsMatc === void 0 ? false : _ref$spaceSelectsMatc,
        _ref$selectWithComma = _ref.selectWithComma,
        selectWithComma = _ref$selectWithComma === void 0 ? false : _ref$selectWithComma,
        _ref$searchOpts = _ref.searchOpts,
        searchOpts = _ref$searchOpts === void 0 ? {} : _ref$searchOpts,
        _ref$editor = _ref.editor,
        editor = _ref$editor === void 0 ? {} : _ref$editor,
        _ref$isValidSelection = _ref.isValidSelection,
        isValidSelection = _ref$isValidSelection === void 0 ? null : _ref$isValidSelection,
        _ref$menuItemLimit = _ref.menuItemLimit,
        menuItemLimit = _ref$menuItemLimit === void 0 ? null : _ref$menuItemLimit;

    _classCallCheck(this, Tribute);

    this.autocompleteMode = autocompleteMode;
    this.menuSelected = 0;
    this.current = {};
    this.inputEvent = false;
    this.isActive = false;
    this.menuContainer = menuContainer;
    this.scrollContainer = scrollContainer;
    this.allowSpaces = allowSpaces;
    this.replaceTextSuffix = replaceTextSuffix;
    this.positionMenu = positionMenu;
    this.hasTrailingSpace = false;
    this.spaceSelectsMatch = spaceSelectsMatch;
    this.selectWithComma = selectWithComma;
    this.invalidEvent = document.createEvent("Event");
    this.invalidEvent.initEvent("invalid", true, true);

    if (this.autocompleteMode) {
      trigger = "";
      allowSpaces = false;
    }

    if (values) {
      this.collection = [{
        // symbol that starts the lookup
        trigger: trigger,
        // is it wrapped in an iframe
        iframe: iframe,
        // class applied to selected item
        selectClass: selectClass,
        // function called on select that retuns the content to insert
        selectTemplate: (selectTemplate || Tribute.defaultSelectTemplate).bind(this),
        // function called that returns content for an item
        menuItemTemplate: (menuItemTemplate || Tribute.defaultMenuItemTemplate).bind(this),
        // function called when menu is empty, disables hiding of menu.
        noMatchTemplate: function (t) {
          if (typeof t === "function") {
            return t.bind(_this);
          }

          return noMatchTemplate || function () {
            return "";
          }.bind(_this);
        }(noMatchTemplate),
        headerTemplate: function (t) {
          if (typeof t === "function") {
            return t.bind(_this);
          }

          return headerTemplate || function () {
            return "";
          }.bind(_this);
        }(headerTemplate),
        // column to search against in the object
        lookup: lookup,
        // column that contains the content to insert by default
        fillAttr: fillAttr,
        // array of objects or a function returning an array of objects
        values: values,
        requireLeadingSpace: requireLeadingSpace,
        searchOpts: searchOpts,
        editor: editor,
        selectWithComma: selectWithComma,
        isValidSelection: function (t) {
          if (typeof t === "function") {
            return t.bind(_this);
          }

          return isValidSelection || function () {
            return "";
          }.bind(_this);
        }(isValidSelection),
        menuItemLimit: menuItemLimit
      }];
    } else if (collection) {
      if (this.autocompleteMode) console.warn("Tribute in autocomplete mode does not work for collections");
      this.collection = collection.map(function (item) {
        return {
          trigger: item.trigger || trigger,
          iframe: item.iframe || iframe,
          selectClass: item.selectClass || selectClass,
          selectTemplate: (item.selectTemplate || Tribute.defaultSelectTemplate).bind(_this),
          menuItemTemplate: (item.menuItemTemplate || Tribute.defaultMenuItemTemplate).bind(_this),
          // function called when menu is empty, disables hiding of menu.
          noMatchTemplate: function (t) {
            if (typeof t === "function") {
              return t.bind(_this);
            }

            return null;
          }(noMatchTemplate),
          headerTemplate: function (t) {
            if (typeof t === "function") {
              return t.bind(_this);
            }

            return null;
          }(headerTemplate),
          lookup: item.lookup || lookup,
          fillAttr: item.fillAttr || fillAttr,
          values: item.values,
          requireLeadingSpace: item.requireLeadingSpace,
          searchOpts: item.searchOpts || searchOpts,
          editor: item.editor || editor,
          isValidSelection: function (t) {
            if (typeof t === "function") {
              return t.bind(_this);
            }

            return null;
          }(isValidSelection),
          menuItemLimit: item.menuItemLimit || menuItemLimit
        };
      });
    } else {
      throw new Error("[Tribute] No collection specified.");
    }

    new _TributeRange.default(this);
    new _TributeEvents.default(this);
    new _TributeMenuEvents.default(this);
    new _TributeSearch.default(this);
  }

  _createClass(Tribute, [{
    key: "triggers",
    value: function triggers() {
      return this.collection.map(function (config) {
        return config.trigger;
      });
    }
  }, {
    key: "attach",
    value: function attach(el, editor) {
      if (!el) {
        throw new Error("[Tribute] Must pass in a DOM node or NodeList.");
      } // Check if it is a jQuery collection


      if (typeof jQuery !== "undefined" && el instanceof window.jQuery) {
        el = el.get();
      } // Is el an Array/Array-like object?


      if (el.constructor === NodeList || el.constructor === HTMLCollection || el.constructor === Array) {
        var length = el.length;

        for (var i = 0; i < length; ++i) {
          this._attach(el[i]);
        }
      } else {
        this._attach(el, editor);
      }
    }
  }, {
    key: "_attach",
    value: function _attach(el, editor) {
      if (el.hasAttribute("data-tribute")) {
        console.warn("Tribute was already bound to " + el.nodeName);
      }

      this.ensureEditable(el);
      this.events.bind(el, editor);

      if (this.scrollContainer) {
        this.scrollContainer.addEventListener("scroll", this.scrollEvent.bind(this));
      }

      el.setAttribute("data-tribute", true);
    }
  }, {
    key: "scrollEvent",
    value: function scrollEvent(e) {
      this.events.scroll(this, e);
    }
  }, {
    key: "ensureEditable",
    value: function ensureEditable(element) {
      if (Tribute.inputTypes().indexOf(element.nodeName) === -1) {
        if (element.contentEditable) {
          element.contentEditable = true;
        } else {
          throw new Error("[Tribute] Cannot bind to " + element.nodeName);
        }
      }
    }
  }, {
    key: "createMenu",
    value: function createMenu() {
      var wrapper = this.range.getDocument().createElement("div"),
          ul = this.range.getDocument().createElement("ul");
      wrapper.className = "tribute-container";
      wrapper.appendChild(ul);

      if (this.menuContainer) {
        return this.menuContainer.appendChild(wrapper);
      }

      return this.range.getDocument().body.appendChild(wrapper);
    }
  }, {
    key: "showMenuFor",
    value: function showMenuFor(element, scrollTo) {
      var _this2 = this;

      // Only proceed if menu isn't already shown for the current element & mentionText
      if (this.isActive && this.current.element === element && this.current.mentionText === this.currentMentionTextSnapshot) {
        return;
      }

      this.currentMentionTextSnapshot = this.current.mentionText; // create the menu if it doesn't exist.

      if (!this.menu) {
        this.menu = this.createMenu();
        element.tributeMenu = this.menu;
        this.menuEvents.bind(this.menu);
      }

      this.isActive = true;
      this.menuSelected = 0;

      if (!this.current.mentionText) {
        this.current.mentionText = "";
      }

      var processValues = function processValues(values, text) {
        // Tribute may not be active any more by the time the value callback returns
        if (!_this2.isActive) {
          return;
        }

        var items = _this2.search.filter(_this2.current.mentionText, values, {
          pre: _this2.current.collection.searchOpts.pre || "<span>",
          post: _this2.current.collection.searchOpts.post || "</span>",
          extract: function extract(el) {
            if (typeof _this2.current.collection.lookup === "string") {
              return el[_this2.current.collection.lookup];
            } else if (typeof _this2.current.collection.lookup === "function") {
              return _this2.current.collection.lookup(el, _this2.current.mentionText);
            } else {
              throw new Error("Invalid lookup attribute, lookup must be string or function.");
            }
          }
        });

        _this2.current.filteredItems = items;

        var ul = _this2.menu.querySelector("ul");

        _this2.range.positionMenuAtCaret(scrollTo);

        if (_this2.current.collection.headerTemplate && _this2.current.collection.headerTemplate(text)) {
          var header = document.createElement("div");
          header.setAttribute("class", "header");
          header.innerHTML = _this2.current.collection.headerTemplate(text);

          var oldHeader = _this2.menu.querySelector(".header");

          if (oldHeader && oldHeader.remove) {
            oldHeader.remove();
          } else if (oldHeader && !oldHeader.remove) {
            oldHeader.parentNode.removeChild(oldHeader);
          }

          _this2.menu.insertBefore(header, _this2.menu.childNodes[0]);
        }

        if (!items.length) {
          var noMatchEvent = new CustomEvent("tribute-no-match", {
            detail: _this2.menu
          });

          _this2.current.element.dispatchEvent(noMatchEvent);

          if (!_this2.current.collection.noMatchTemplate) {
            _this2.hideMenu();
          } else {
            ul.innerHTML = _this2.current.collection.noMatchTemplate();
          }

          return;
        }

        if (_this2.current.collection.menuItemLimit) {
          items = items.slice(0, _this2.current.collection.menuItemLimit);
        }

        ul.innerHTML = "";

        var fragment = _this2.range.getDocument().createDocumentFragment();

        items.forEach(function (item, index) {
          var li = _this2.range.getDocument().createElement("li");

          li.setAttribute("data-index", index);
          li.addEventListener("mousemove", function (e) {
            var li = e.target;
            var index = li.getAttribute("data-index") || li.parentNode && li.parentNode.getAttribute("data-index");

            if (e.movementY !== 0) {
              _this2.events.setActiveLi(index);
            }
          });

          if (_this2.menuSelected === index) {
            li.className = _this2.current.collection.selectClass;
          }

          li.innerHTML = _this2.current.collection.menuItemTemplate(item);
          fragment.appendChild(li);
        });
        ul.appendChild(fragment);
      };

      if (typeof this.current.collection.values === "function") {
        this.current.collection.values(this.current.mentionText, processValues);
      } else {
        processValues(this.current.collection.values, this.current.mentionText);
      }

      this.menu.querySelector("ul").scrollTop = 0;
    }
  }, {
    key: "showMenuForCollection",
    value: function showMenuForCollection(element, collectionIndex) {
      if (element !== document.activeElement) {
        this.placeCaretAtEnd(element);
      }

      this.current.collection = this.collection[collectionIndex || 0];
      this.current.externalTrigger = true;
      this.current.element = element;
      if (element.isContentEditable) this.insertTextAtCursor(this.current.collection.trigger);else this.insertAtCaret(element, this.current.collection.trigger);
      this.showMenuFor(element);
    } // TODO: make sure this works for inputs/textareas

  }, {
    key: "placeCaretAtEnd",
    value: function placeCaretAtEnd(el) {
      el.focus();

      if (typeof window.getSelection != "undefined" && typeof document.createRange != "undefined") {
        var range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } else if (typeof document.body.createTextRange != "undefined") {
        var textRange = document.body.createTextRange();
        textRange.moveToElementText(el);
        textRange.collapse(false);
        textRange.select();
      }
    } // for contenteditable

  }, {
    key: "insertTextAtCursor",
    value: function insertTextAtCursor(text) {
      // eslint-disable-next-line
      var sel, range, html;
      sel = window.getSelection();
      range = sel.getRangeAt(0);
      range.deleteContents();
      var textNode = document.createTextNode(text);
      range.insertNode(textNode);
      range.selectNodeContents(textNode);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
    } // for regular inputs

  }, {
    key: "insertAtCaret",
    value: function insertAtCaret(textarea, text) {
      var scrollPos = textarea.scrollTop;
      var caretPos = textarea.selectionStart;
      var front = textarea.value.substring(0, caretPos);
      var back = textarea.value.substring(textarea.selectionEnd, textarea.value.length);
      textarea.value = front + text + back;
      caretPos = caretPos + text.length;
      textarea.selectionStart = caretPos;
      textarea.selectionEnd = caretPos;
      textarea.focus();
      textarea.scrollTop = scrollPos;
    }
  }, {
    key: "hideMenu",
    value: function hideMenu() {
      if (this.menu) {
        this.menu.style.cssText = "display: none;";
        this.isActive = false;
        this.menuSelected = 0;
        this.current = {};
      }
    }
  }, {
    key: "selectItemAtIndex",
    value: function selectItemAtIndex(index, originalEvent) {
      index = parseInt(index);
      if (typeof index !== "number" || isNaN(index)) return;
      var item = this.current.filteredItems[index];

      if (typeof this.current.collection.isValidSelection === "function" && this.current.collection.isValidSelection(item, this.current.collection.editor) === false) {
        this.current.collection.editor.el.dispatchEvent(this.invalidEvent);
        return;
      }

      var content = this.current.collection.selectTemplate(item);
      if (content !== null) this.replaceText(content, originalEvent, item);
    }
  }, {
    key: "replaceText",
    value: function replaceText(content, originalEvent, item) {
      this.range.replaceTriggerText(content, true, true, originalEvent, item);
    }
  }, {
    key: "_append",
    value: function _append(collection, newValues, replace) {
      if (typeof collection.values === "function") {
        throw new Error("Unable to append to values, as it is a function.");
      } else if (!replace) {
        collection.values = collection.values.concat(newValues);
      } else {
        collection.values = newValues;
      }
    }
  }, {
    key: "append",
    value: function append(collectionIndex, newValues, replace) {
      var index = parseInt(collectionIndex);
      if (typeof index !== "number") throw new Error("please provide an index for the collection to update.");
      var collection = this.collection[index];

      this._append(collection, newValues, replace);
    }
  }, {
    key: "appendCurrent",
    value: function appendCurrent(newValues, replace) {
      if (this.isActive) {
        this._append(this.current.collection, newValues, replace);
      } else {
        throw new Error("No active state. Please use append instead and pass an index.");
      }
    }
  }, {
    key: "detach",
    value: function detach(el) {
      if (!el) {
        throw new Error("[Tribute] Must pass in a DOM node or NodeList.");
      } // Check if it is a jQuery collection


      if (typeof jQuery !== "undefined" && el instanceof window.jQuery) {
        el = el.get();
      } // Is el an Array/Array-like object?


      if (el.constructor === NodeList || el.constructor === HTMLCollection || el.constructor === Array) {
        var length = el.length;

        for (var i = 0; i < length; ++i) {
          this._detach(el[i]);
        }
      } else {
        this._detach(el);
      }
    }
  }, {
    key: "_detach",
    value: function _detach(el) {
      var _this3 = this;

      this.events.unbind(el);

      if (el.tributeMenu) {
        this.menuEvents.unbind(el.tributeMenu);
      }

      if (this.scrollContainer) {
        this.scrollContainer.removeEventListener("scroll", this.scrollEvent);
      }

      setTimeout(function () {
        el.removeAttribute("data-tribute");
        _this3.isActive = false;

        if (el.tributeMenu) {
          el.tributeMenu.remove();
        }
      });
    }
  }], [{
    key: "defaultSelectTemplate",
    value: function defaultSelectTemplate(item) {
      if (typeof item === "undefined") return null;

      if (this.range.isContentEditable(this.current.element)) {
        return '<span class="tribute-mention">' + (this.current.collection.trigger + item.original[this.current.collection.fillAttr]) + "</span>";
      }

      return this.current.collection.trigger + item.original[this.current.collection.fillAttr];
    }
  }, {
    key: "defaultMenuItemTemplate",
    value: function defaultMenuItemTemplate(matchItem) {
      return matchItem.string;
    }
  }, {
    key: "inputTypes",
    value: function inputTypes() {
      return ["TEXTAREA", "INPUT"];
    }
  }]);

  return Tribute;
}();

var _default = Tribute;
exports.default = _default;
module.exports = exports.default;

},{"./TributeEvents":2,"./TributeMenuEvents":3,"./TributeRange":4,"./TributeSearch":5,"./utils":7}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var TributeEvents =
/*#__PURE__*/
function () {
  function TributeEvents(tribute) {
    _classCallCheck(this, TributeEvents);

    this.tribute = tribute;
    this.tribute.events = this;
  }

  _createClass(TributeEvents, [{
    key: "bind",
    value: function bind(element, editor) {
      element.boundKeydown = this.keydown.bind(element, this, editor);
      element.boundKeyup = this.keyup.bind(element, this, editor);
      element.boundInput = this.input.bind(element, this, editor);
      element.addEventListener("keydown", element.boundKeydown, false);
      element.addEventListener("keyup", element.boundKeyup, false);
      element.addEventListener("input", element.boundInput, false);
    }
  }, {
    key: "unbind",
    value: function unbind(element) {
      element.removeEventListener("keydown", element.boundKeydown, false);
      element.removeEventListener("keyup", element.boundKeyup, false);
      element.removeEventListener("input", element.boundInput, false);
      delete element.boundKeydown;
      delete element.boundKeyup;
      delete element.boundInput;
    } // eslint-disable-next-line

  }, {
    key: "scroll",
    value: function scroll(instance, e) {
      instance.isActive = false;
      instance.hideMenu();
    }
  }, {
    key: "keydown",
    value: function keydown(instance, editor, event) {
      if (instance.tribute.isActive && [16, 17, 18, 20].includes(event.keyCode)) {
        return;
      }

      if (instance.shouldDeactivate(event)) {
        instance.tribute.isActive = false;
        instance.tribute.hideMenu();
      }

      var element = this;
      instance.commandEvent = false;
      TributeEvents.keys().forEach(function (o) {
        if (o.key === event.keyCode) {
          instance.commandEvent = true;
          instance.callbacks()[o.value.toLowerCase()](event, element, editor);
        }
      });
    }
  }, {
    key: "input",
    value: function input(instance, event, editor) {
      instance.inputEvent = true;
      instance.keyup.call(this, instance, event, editor);
    }
  }, {
    key: "click",
    value: function click(instance, event) {
      var tribute = instance.tribute;

      if (tribute.menu && tribute.menu.contains(event.target)) {
        event.preventDefault();
        event.stopPropagation();

        if (event.target.getAttribute("class") === "header" || event.target.tagName === "UL") {
          return;
        }

        var li = event.target;

        while (li.nodeName.toLowerCase() !== "li") {
          li = li.parentNode;

          if (!li || li === tribute.menu) {
            throw new Error("cannot find the <li> container for the click");
          }
        }

        tribute.selectItemAtIndex(li.getAttribute("data-index"), event);
        tribute.hideMenu(); // TODO: should fire with externalTrigger and target is outside of menu
      } else if (tribute.current.element && !tribute.current.externalTrigger) {
        tribute.current.externalTrigger = false;
        setTimeout(function () {
          return tribute.hideMenu();
        });
      }
    }
  }, {
    key: "keyup",
    value: function keyup(instance, editor, event) {
      if (instance.tribute.isActive && [16, 17, 18, 20].includes(event.keyCode)) {
        return;
      }

      if (instance.inputEvent) {
        instance.inputEvent = false;
      }

      instance.updateSelection(this);
      if (event.keyCode === 27) return;

      if (editor && editor.charCounter && editor.charCounter.count() === 0) {
        instance.tribute.isActive = false;
        instance.tribute.hideMenu();
        return;
      }

      if (!instance.tribute.allowSpaces && instance.tribute.hasTrailingSpace) {
        instance.tribute.hasTrailingSpace = false;
        instance.commandEvent = true;
        instance.callbacks()["space"](event, this);
        return;
      }

      if (!instance.tribute.isActive) {
        if (instance.tribute.autocompleteMode) {
          instance.callbacks().triggerChar(event, this, "");
        } else {
          var keyCode = instance.getKeyCode(instance, this, event);
          if (isNaN(keyCode) || !keyCode) return;
          var trigger = instance.tribute.triggers().find(function (trigger) {
            return trigger.charCodeAt(0) === keyCode;
          });

          if (typeof trigger !== "undefined") {
            instance.callbacks().triggerChar(event, this, trigger, true);
          }
        }
      }

      if ((instance.tribute.current.trigger || instance.tribute.autocompleteMode) && instance.commandEvent === false || instance.tribute.isActive && [8, 46].includes(event.keyCode)) {
        if (event.keyCode === 81) {
          var text = instance.tribute.range.getTextPrecedingCurrentSelection();

          if (text.length > 1) {
            instance.tribute.hideMenu();
            return;
          } else {
            instance.tribute.showMenuFor(this, true);
          }
        } else {
          instance.tribute.showMenuFor(this, true);
        }
      }
    }
  }, {
    key: "shouldDeactivate",
    value: function shouldDeactivate(event) {
      if (!this.tribute.isActive) return false;

      if (this.tribute.current.mentionText.length === 0) {
        var eventKeyPressed = false;
        TributeEvents.keys().forEach(function (o) {
          if (event.keyCode === o.key) eventKeyPressed = true;
        });
        return !eventKeyPressed;
      }

      return false;
    } // eslint-disable-next-line

  }, {
    key: "getKeyCode",
    value: function getKeyCode(instance, el, event) {
      // eslint-disable-next-line
      var char;
      var tribute = instance.tribute;
      var info = tribute.range.getTriggerInfo(false, tribute.hasTrailingSpace, true, tribute.allowSpaces, tribute.autocompleteMode);

      if (info) {
        return info.mentionTriggerChar.charCodeAt(0);
      } else {
        return false;
      }
    }
  }, {
    key: "updateSelection",
    value: function updateSelection(el) {
      this.tribute.current.element = el;
      var info = this.tribute.range.getTriggerInfo(false, this.tribute.hasTrailingSpace, true, this.tribute.allowSpaces, this.tribute.autocompleteMode);

      if (info) {
        this.tribute.current.selectedPath = info.mentionSelectedPath;
        this.tribute.current.mentionText = info.mentionText;
        this.tribute.current.selectedOffset = info.mentionSelectedOffset;
      }
    }
  }, {
    key: "callbacks",
    value: function callbacks() {
      var _this = this;

      return {
        triggerChar: function triggerChar(e, el, trigger) {
          var showMenu = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;

          var text = _this.tribute.range.getTextPrecedingCurrentSelection();

          var words = text.split(/\s/);
          var lastWord = words[words.length - 1];

          if (lastWord.split("@").length - 1 > 1) {
            return;
          }

          if (lastWord.trim()[0] !== "@") {
            return;
          }

          var tribute = _this.tribute;
          tribute.current.trigger = trigger;
          var collectionItem = tribute.collection.find(function (item) {
            return item.trigger === trigger;
          });
          tribute.current.collection = collectionItem;
          if (tribute.inputEvent || showMenu) tribute.showMenuFor(el, true);
        },
        // eslint-disable-next-line
        enter: function enter(e, el) {
          // choose selection
          if (_this.tribute.isActive && _this.tribute.current.filteredItems) {
            e.preventDefault();
            e.stopPropagation();
            setTimeout(function () {
              _this.tribute.selectItemAtIndex(_this.tribute.menuSelected, e);

              _this.tribute.hideMenu();
            }, 0);
          }
        },
        comma: function comma(e, el) {
          if (_this.tribute.isActive) {
            if (_this.tribute.selectWithComma) {
              _this.callbacks().enter(e, el);
            }
          }
        },
        // eslint-disable-next-line
        escape: function escape(e, el) {
          if (_this.tribute.isActive) {
            e.preventDefault();
            e.stopPropagation();
            _this.tribute.isActive = false;

            _this.tribute.hideMenu();
          }
        },
        tab: function tab(e, el) {
          // choose first match
          _this.callbacks().enter(e, el);
        },
        // eslint-disable-next-line
        space: function space(e, el, editor) {
          if (_this.tribute.isActive) {
            if (_this.tribute.spaceSelectsMatch) {
              _this.callbacks().enter(e, el);
            } else if (!_this.tribute.allowSpaces) {
              e.stopPropagation();
              setTimeout(function () {
                _this.tribute.hideMenu();

                _this.tribute.isActive = false;
              }, 0);
            }
          }

          var text = _this.tribute.range.getTextPrecedingCurrentSelection().trim();

          if (text.lastIndexOf(_this.tribute.current.trigger) === text.length - 1) {
            e.stopPropagation();
            setTimeout(function () {
              _this.tribute.hideMenu();

              _this.tribute.isActive = false;
            }, 0);
          }
        },
        // eslint-disable-next-line
        up: function up(e, el) {
          // navigate up ul
          if (_this.tribute.isActive && _this.tribute.current.filteredItems) {
            e.preventDefault();
            e.stopPropagation();
            var count = _this.tribute.current.filteredItems.length,
                selected = _this.tribute.menuSelected;

            if (count > selected && selected > 0) {
              _this.tribute.menuSelected--;

              _this.setActiveLi();
            } else if (selected === 0) {
              _this.tribute.menuSelected = count - 1;

              _this.setActiveLi();

              _this.tribute.menu.querySelector("ul").scrollTop = _this.tribute.menu.querySelector("ul").offsetHeight;
            }
          }
        },
        // eslint-disable-next-line
        down: function down(e, el) {
          // navigate down ul
          if (_this.tribute.isActive && _this.tribute.current.filteredItems) {
            e.preventDefault();
            e.stopPropagation();
            var count = _this.tribute.current.filteredItems.length - 1,
                selected = _this.tribute.menuSelected;

            if (count > selected) {
              _this.tribute.menuSelected++;

              _this.setActiveLi();
            } else if (count === selected) {
              _this.tribute.menuSelected = 0;

              _this.setActiveLi();

              _this.tribute.menu.querySelector("ul").scrollTop = 0;
            }
          }
        },
        delete: function _delete(e, el) {
          if (_this.tribute.isActive && _this.tribute.current.mentionText.length < 1) {
            _this.tribute.hideMenu();
          } else if (_this.tribute.isActive) {
            _this.tribute.showMenuFor(el);
          } else if (!_this.tribute.isActive) {
            var text = _this.tribute.range.getTextPrecedingCurrentSelection();

            var words = text.split(" ");

            if (words[words.length - 1].split("@").length - 1 > 1) {
              return;
            }

            if (words[words.length - 1].trim()[0] !== "@") {
              return;
            }

            _this.tribute.inputEvent = true;

            _this.callbacks().triggerChar(e, el, _this.tribute.current.trigger || "@", true);
          }
        }
      };
    }
  }, {
    key: "setActiveLi",
    value: function setActiveLi(index) {
      var lis = this.tribute.menu.querySelectorAll("li"),
          length = lis.length >>> 0;
      if (index) this.tribute.menuSelected = parseInt(index);

      for (var i = 0; i < length; i++) {
        var li = lis[i];

        if (i === this.tribute.menuSelected) {
          li.classList.add(this.tribute.current.collection.selectClass);
          var liClientRect = li.getBoundingClientRect();
          var menuClientRect = this.tribute.menu.querySelector("ul").getBoundingClientRect();

          if (liClientRect.bottom > menuClientRect.bottom) {
            var scrollDistance = liClientRect.bottom - menuClientRect.bottom;
            this.tribute.menu.querySelector("ul").scrollTop += scrollDistance;
          } else if (liClientRect.top < menuClientRect.top) {
            var _scrollDistance = menuClientRect.top - liClientRect.top;

            this.tribute.menu.querySelector("ul").scrollTop -= _scrollDistance;
          }
        } else {
          li.classList.remove(this.tribute.current.collection.selectClass);
        }
      }
    }
  }, {
    key: "getFullHeight",
    value: function getFullHeight(elem, includeMargin) {
      var height = elem.getBoundingClientRect().height;

      if (includeMargin) {
        var style = elem.currentStyle || window.getComputedStyle(elem);
        return height + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
      }

      return height;
    }
  }], [{
    key: "keys",
    value: function keys() {
      return [{
        key: 9,
        value: "TAB"
      }, {
        key: 8,
        value: "DELETE"
      }, {
        key: 13,
        value: "ENTER"
      }, {
        key: 27,
        value: "ESCAPE"
      }, {
        key: 32,
        value: "SPACE"
      }, {
        key: 38,
        value: "UP"
      }, {
        key: 40,
        value: "DOWN"
      }, {
        key: 188,
        value: "COMMA"
      }];
    }
  }, {
    key: "remove",
    value: function remove(elem) {
      if (elem && elem.remove) {
        elem.remove();
        return;
      }

      if (elem && !elem.remove) {
        elem.parentNode.removeChild(elem);
      }
    }
  }]);

  return TributeEvents;
}();

var _default = TributeEvents;
exports.default = _default;
module.exports = exports.default;

},{}],3:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var TributeMenuEvents =
/*#__PURE__*/
function () {
  function TributeMenuEvents(tribute) {
    _classCallCheck(this, TributeMenuEvents);

    this.tribute = tribute;
    this.tribute.menuEvents = this;
    this.menu = this.tribute.menu;
  } // eslint-disable-next-line


  _createClass(TributeMenuEvents, [{
    key: "bind",
    value: function bind(menu) {
      var _this = this;

      this.menuClickEvent = this.tribute.events.click.bind(null, this);
      this.menuContainerScrollEvent = this.debounce(function () {
        if (_this.tribute.isActive) {
          _this.tribute.showMenuFor(_this.tribute.current.element, false);
        }
      }, 300, false);
      this.windowResizeEvent = this.debounce(function () {
        if (_this.tribute.isActive) {
          _this.tribute.range.positionMenuAtCaret(true);
        }
      }, 300, false); // fixes IE11 issues with mousedown

      this.tribute.range.getDocument().addEventListener("MSPointerDown", this.menuClickEvent, false);
      this.tribute.range.getDocument().addEventListener("mousedown", this.menuClickEvent, false);
      window.addEventListener("resize", this.windowResizeEvent);

      if (this.menuContainer) {
        this.menuContainer.addEventListener("scroll", this.menuContainerScrollEvent, false);
      } else {
        window.addEventListener("scroll", this.menuContainerScrollEvent);
      }
    } // eslint-disable-next-line

  }, {
    key: "unbind",
    value: function unbind(menu) {
      this.tribute.range.getDocument().removeEventListener("mousedown", this.menuClickEvent, false);
      this.tribute.range.getDocument().removeEventListener("MSPointerDown", this.menuClickEvent, false);
      window.removeEventListener("resize", this.windowResizeEvent);

      if (this.menuContainer) {
        this.menuContainer.removeEventListener("scroll", this.menuContainerScrollEvent, false);
      } else {
        window.removeEventListener("scroll", this.menuContainerScrollEvent);
      }
    }
  }, {
    key: "debounce",
    value: function debounce(func, wait, immediate) {
      var _this2 = this,
          _arguments = arguments;

      var timeout;
      return function () {
        var context = _this2,
            args = _arguments;

        var later = function later() {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };

        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }
  }]);

  return TributeMenuEvents;
}();

var _default = TributeMenuEvents;
exports.default = _default;
module.exports = exports.default;

},{}],4:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

// Thanks to https://github.com/jeff-collins/ment.io
var TributeRange =
/*#__PURE__*/
function () {
  function TributeRange(tribute) {
    _classCallCheck(this, TributeRange);

    this.tribute = tribute;
    this.tribute.range = this;
  }

  _createClass(TributeRange, [{
    key: "getDocument",
    value: function getDocument() {
      var iframe;

      if (this.tribute.current.collection) {
        iframe = this.tribute.current.collection.iframe;
      }

      if (!iframe) {
        return document;
      }

      return iframe.contentWindow.document;
    }
  }, {
    key: "positionMenuAtCaret",
    value: function positionMenuAtCaret(scrollTo) {
      var _this = this;

      var context = this.tribute.current,
          coordinates;
      var info = this.getTriggerInfo(false, this.tribute.hasTrailingSpace, true, this.tribute.allowSpaces, this.tribute.autocompleteMode);

      if (typeof info !== "undefined") {
        if (!this.tribute.positionMenu) {
          this.tribute.menu.style.cssText = "display: block;";
          return;
        }

        if (!this.isContentEditable(context.element)) {
          coordinates = this.getTextAreaOrInputUnderlinePosition(this.tribute.current.element, info.mentionPosition);
        } else {
          coordinates = this.getContentEditableCaretPosition(info.mentionPosition);
        }

        this.tribute.menu.style.cssText = "top: ".concat(coordinates.top, "px;\n                                     left: ").concat(coordinates.left, "px;\n                                     right: ").concat(coordinates.right, "px;\n                                     bottom: ").concat(coordinates.bottom, "px;\n                                     position: absolute;\n                                     z-index: 10000;\n                                     display: block;");

        if (coordinates.left === "auto") {
          this.tribute.menu.style.left = "auto";
        }

        if (coordinates.top === "auto") {
          this.tribute.menu.style.top = "auto";
        }

        if (scrollTo) this.scrollIntoView();
        window.setTimeout(function () {
          var menuDimensions = {
            width: _this.tribute.menu.offsetWidth,
            height: _this.tribute.menu.offsetHeight
          };

          var menuIsOffScreen = _this.isMenuOffScreen(coordinates, menuDimensions);

          var menuIsOffScreenHorizontally = window.innerWidth > menuDimensions.width && (menuIsOffScreen.left || menuIsOffScreen.right);
          var menuIsOffScreenVertically = window.innerHeight > menuDimensions.height && (menuIsOffScreen.top || menuIsOffScreen.bottom);

          if (menuIsOffScreenHorizontally || menuIsOffScreenVertically) {
            _this.tribute.menu.style.cssText = "display: none";

            _this.positionMenuAtCaret(scrollTo);
          }
        }, 0);
      } else {
        this.tribute.menu.style.cssText = "display: none";
      }
    }
  }, {
    key: "selectElement",
    value: function selectElement(targetElement, path, offset) {
      var range;
      var elem = targetElement;

      if (path) {
        for (var i = 0; i < path.length; i++) {
          elem = elem.childNodes[path[i]];

          if (elem === undefined) {
            return;
          }

          while (elem.length < offset) {
            offset -= elem.length;
            elem = elem.nextSibling;
          }

          if (elem.childNodes.length === 0 && !elem.length) {
            elem = elem.previousSibling;
          }
        }
      }

      var sel = this.getWindowSelection();
      range = this.getDocument().createRange();
      range.setStart(elem, offset);
      range.setEnd(elem, offset);
      range.collapse(true);

      try {
        sel.removeAllRanges(); // eslint-disable-next-line
      } catch (error) {}

      sel.addRange(range);
      targetElement.focus();
    }
  }, {
    key: "replaceTriggerText",
    value: function replaceTriggerText(text, requireLeadingSpace, hasTrailingSpace, originalEvent, item) {
      var info = this.getTriggerInfo(true, hasTrailingSpace, requireLeadingSpace, this.tribute.allowSpaces, this.tribute.autocompleteMode);

      if (info !== undefined) {
        var context = this.tribute.current;
        var replaceEvent = new CustomEvent("tribute-replaced", {
          detail: {
            item: item,
            instance: context,
            context: info,
            event: originalEvent
          }
        });

        if (!this.isContentEditable(context.element)) {
          var myField = this.tribute.current.element;
          var textSuffix = typeof this.tribute.replaceTextSuffix == "string" ? this.tribute.replaceTextSuffix : " ";
          text += textSuffix;
          var startPos = info.mentionPosition;
          var endPos = info.mentionPosition + info.mentionText.length + textSuffix.length;
          myField.value = myField.value.substring(0, startPos) + text + myField.value.substring(endPos, myField.value.length);
          myField.selectionStart = startPos + text.length;
          myField.selectionEnd = startPos + text.length;
        } else {
          // add a space to the end of the pasted text
          var _textSuffix = typeof this.tribute.replaceTextSuffix == "string" ? this.tribute.replaceTextSuffix : "\xA0";

          if (originalEvent.keyCode === 188) {
            _textSuffix = "," + _textSuffix;
          }

          text += _textSuffix;
          this.pasteHtml(text, info.mentionPosition, info.mentionPosition + info.mentionText.length + !this.tribute.autocompleteMode);
        }

        context.element.dispatchEvent(replaceEvent);
      }
    }
  }, {
    key: "pasteHtml",
    value: function pasteHtml(html, startPos, endPos) {
      var range, sel, selEl;
      sel = this.getWindowSelection();
      var _sel = sel,
          anchorOffset = _sel.anchorOffset,
          anchorNode = _sel.anchorNode;

      if (anchorNode.childNodes && anchorNode.childNodes[anchorOffset]) {
        var child = anchorNode.childNodes[anchorOffset];

        if (child.nodeType === Node.TEXT_NODE) {
          selEl = child;
        } else if (anchorOffset > 0 && child.nodeType === Node.ELEMENT_NODE) {
          selEl = anchorNode.childNodes[anchorOffset - 1];
        }
      } else {
        selEl = sel.anchorNode;
      }

      range = this.getDocument().createRange();
      range.setStart(selEl, startPos);
      range.setEnd(selEl, endPos);
      range.deleteContents();
      var el = this.getDocument().createElement("div");
      el.innerHTML = html;
      var frag = this.getDocument().createDocumentFragment(),
          node,
          lastNode;

      while (node = el.firstChild) {
        lastNode = frag.appendChild(node);
      }

      range.insertNode(frag); // Preserve the selection

      if (lastNode) {
        range = range.cloneRange();
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  }, {
    key: "getWindowSelection",
    value: function getWindowSelection() {
      if (this.tribute.collection.iframe) {
        return this.tribute.collection.iframe.contentWindow.getSelection();
      }

      return window.getSelection();
    }
  }, {
    key: "getNodePositionInParent",
    value: function getNodePositionInParent(element) {
      if (element.parentNode === null) {
        return 0;
      }

      for (var i = 0; i < element.parentNode.childNodes.length; i++) {
        var node = element.parentNode.childNodes[i];

        if (node === element) {
          return i;
        }
      }
    } // eslint-disable-next-line

  }, {
    key: "getContentEditableSelectedPath",
    value: function getContentEditableSelectedPath(ctx) {
      var sel = this.getWindowSelection();
      var selected = sel.anchorNode;
      var path = [];
      var offset;

      if (selected != null) {
        var i;
        var ce = selected.contentEditable;

        while (selected !== null && ce !== "true") {
          i = this.getNodePositionInParent(selected);
          path.push(i);
          selected = selected.parentNode;

          if (selected !== null) {
            ce = selected.contentEditable;
          }
        }

        path.reverse(); // getRangeAt may not exist, need alternative

        offset = sel.getRangeAt(0).startOffset;
        return {
          selected: selected,
          path: path,
          offset: offset
        };
      }
    }
  }, {
    key: "getTextPrecedingCurrentSelection",
    value: function getTextPrecedingCurrentSelection() {
      var context = this.tribute.current,
          text = "";

      if (!this.isContentEditable(context.element)) {
        var textComponent = this.tribute.current.element;

        if (textComponent) {
          var startPos = textComponent.selectionStart;

          if (textComponent.value && startPos >= 0) {
            text = textComponent.value.substring(0, startPos);
          }
        }
      } else {
        var selectedElem = this.getWindowSelection().anchorNode;

        if (selectedElem != null) {
          var anchorOffset = this.getWindowSelection().anchorOffset;

          if (selectedElem.childNodes && selectedElem.childNodes[anchorOffset]) {
            var child = selectedElem.childNodes[anchorOffset];

            if (child.nodeType === Node.TEXT_NODE) {
              text = child.textContent;
            } else if (anchorOffset > 0 && child.nodeType === Node.ELEMENT_NODE) {
              text += selectedElem.childNodes[anchorOffset - 1].textContent;
            }
          } else {
            var workingNodeContent = selectedElem.textContent;
            var selectStartOffset = this.getWindowSelection().getRangeAt(0).startOffset;

            if (workingNodeContent && selectStartOffset >= 0) {
              text = workingNodeContent.substring(0, selectStartOffset);
            }
          }
        }
      }

      return text;
    }
  }, {
    key: "getLastWordInText",
    value: function getLastWordInText(text) {
      text = text.replace(/\u00A0/g, " "); // https://stackoverflow.com/questions/29850407/how-do-i-replace-unicode-character-u00a0-with-a-space-in-javascript

      var wordsArray = text.split(" ");
      var worldsCount = wordsArray.length - 1;
      return wordsArray[worldsCount].trim();
    }
  }, {
    key: "getTriggerInfo",
    value: function getTriggerInfo(menuAlreadyActive, hasTrailingSpace, requireLeadingSpace, allowSpaces, isAutocomplete) {
      var _this2 = this;

      var ctx = this.tribute.current;
      var selected, path, offset;

      if (!this.isContentEditable(ctx.element)) {
        selected = this.tribute.current.element;
      } else {
        var selectionInfo = this.getContentEditableSelectedPath(ctx);

        if (selectionInfo) {
          selected = selectionInfo.selected;
          path = selectionInfo.path;
          offset = selectionInfo.offset;
        }
      }

      var effectiveRange = this.getTextPrecedingCurrentSelection();
      var lastWordOfEffectiveRange = this.getLastWordInText(effectiveRange);

      if (isAutocomplete) {
        return {
          mentionPosition: effectiveRange.length - lastWordOfEffectiveRange.length,
          mentionText: lastWordOfEffectiveRange,
          mentionSelectedElement: selected,
          mentionSelectedPath: path,
          mentionSelectedOffset: offset
        };
      }

      if (effectiveRange !== undefined && effectiveRange !== null) {
        var mostRecentTriggerCharPos = -1;
        var triggerChar;
        this.tribute.collection.forEach(function (config) {
          var c = config.trigger;
          var idx = config.requireLeadingSpace ? _this2.lastIndexWithLeadingSpace(effectiveRange, c) : effectiveRange.lastIndexOf(c);

          if (idx > mostRecentTriggerCharPos) {
            mostRecentTriggerCharPos = idx;
            triggerChar = c;
            requireLeadingSpace = config.requireLeadingSpace;
          }
        });

        if (mostRecentTriggerCharPos >= 0 && (mostRecentTriggerCharPos === 0 || !requireLeadingSpace || /[\xA0\s]/g.test(effectiveRange.substring(mostRecentTriggerCharPos - 1, mostRecentTriggerCharPos)))) {
          var currentTriggerSnippet = effectiveRange.substring(mostRecentTriggerCharPos + 1, effectiveRange.length);
          triggerChar = effectiveRange.substring(mostRecentTriggerCharPos, mostRecentTriggerCharPos + 1);
          var firstSnippetChar = currentTriggerSnippet.substring(0, 1);
          var leadingSpace = currentTriggerSnippet.length > 0 && (firstSnippetChar === " " || firstSnippetChar === "\xA0");

          if (hasTrailingSpace) {
            currentTriggerSnippet = currentTriggerSnippet.trim();
          }

          var regex = allowSpaces ? /[^\S ]/g : /[\xA0\s]/g;
          this.tribute.hasTrailingSpace = regex.test(currentTriggerSnippet);

          if (!leadingSpace && (menuAlreadyActive || !regex.test(currentTriggerSnippet))) {
            return {
              mentionPosition: mostRecentTriggerCharPos,
              mentionText: currentTriggerSnippet,
              mentionSelectedElement: selected,
              mentionSelectedPath: path,
              mentionSelectedOffset: offset,
              mentionTriggerChar: triggerChar
            };
          }
        }
      }
    }
  }, {
    key: "lastIndexWithLeadingSpace",
    value: function lastIndexWithLeadingSpace(str, char) {
      var reversedStr = str.split("").reverse().join("");
      var index = -1;

      for (var cidx = 0, len = str.length; cidx < len; cidx++) {
        var firstChar = cidx === str.length - 1;
        var leadingSpace = /\s/.test(reversedStr[cidx + 1]);
        var match = char === reversedStr[cidx];

        if (match && (firstChar || leadingSpace)) {
          index = str.length - 1 - cidx;
          break;
        }
      }

      return index;
    }
  }, {
    key: "isContentEditable",
    value: function isContentEditable(element) {
      if (!element) {
        return false;
      }

      return element.nodeName !== "INPUT" && element.nodeName !== "TEXTAREA";
    }
  }, {
    key: "isMenuOffScreen",
    value: function isMenuOffScreen(coordinates, menuDimensions) {
      var windowWidth = window.innerWidth;
      var windowHeight = window.innerHeight;
      var doc = document.documentElement;
      var windowLeft = (window.pageXOffset || doc.scrollLeft) - (doc.clientLeft || 0);
      var windowTop = (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
      var menuTop = typeof coordinates.top === "number" ? coordinates.top : windowTop + windowHeight - coordinates.bottom - menuDimensions.height;
      var menuRight = typeof coordinates.right === "number" ? coordinates.right : coordinates.left + menuDimensions.width;
      var menuBottom = typeof coordinates.bottom === "number" ? coordinates.bottom : coordinates.top + menuDimensions.height;
      var menuLeft = typeof coordinates.left === "number" ? coordinates.left : windowLeft + windowWidth - coordinates.right - menuDimensions.width;
      return {
        top: menuTop < Math.floor(windowTop),
        right: menuRight > Math.ceil(windowLeft + windowWidth),
        bottom: menuBottom > Math.ceil(windowTop + windowHeight),
        left: menuLeft < Math.floor(windowLeft)
      };
    }
  }, {
    key: "getMenuDimensions",
    value: function getMenuDimensions() {
      // Width of the menu depends of its contents and position
      // We must check what its width would be without any obstruction
      // This way, we can achieve good positioning for flipping the menu
      var dimensions = {
        width: null,
        height: null
      };
      this.tribute.menu.style.cssText = "top: 0px;\n                                 left: 0px;\n                                 position: fixed;\n                                 zIndex: 10000;\n                                 display: block;\n                                 visibility; hidden;";
      dimensions.width = this.tribute.menu.offsetWidth;
      dimensions.height = this.tribute.menu.offsetHeight;
      this.tribute.menu.style.cssText = "display: none;";
      return dimensions;
    } // eslint-disable-next-line

  }, {
    key: "getTextAreaOrInputUnderlinePosition",
    value: function getTextAreaOrInputUnderlinePosition(element, position, flipped) {
      var properties = ["direction", "boxSizing", "width", "height", "overflowX", "overflowY", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "fontStyle", "fontVariant", "fontWeight", "fontStretch", "fontSize", "fontSizeAdjust", "lineHeight", "fontFamily", "textAlign", "textTransform", "textIndent", "textDecoration", "letterSpacing", "wordSpacing"];
      var isFirefox = window.mozInnerScreenX !== null;
      var div = this.getDocument().createElement("div");
      div.id = "input-textarea-caret-position-mirror-div";
      this.getDocument().body.appendChild(div);
      var style = div.style;
      var computed = window.getComputedStyle ? getComputedStyle(element) : element.currentStyle;
      style.whiteSpace = "pre-wrap";

      if (element.nodeName !== "INPUT") {
        style.wordWrap = "break-word";
      } // position off-screen


      style.position = "absolute";
      style.visibility = "hidden"; // transfer the element's properties to the div

      properties.forEach(function (prop) {
        style[prop] = computed[prop];
      });

      if (isFirefox) {
        style.width = "".concat(parseInt(computed.width) - 2, "px");
        if (element.scrollHeight > parseInt(computed.height)) style.overflowY = "scroll";
      } else {
        style.overflow = "hidden";
      }

      div.textContent = element.value.substring(0, position);

      if (element.nodeName === "INPUT") {
        div.textContent = div.textContent.replace(/\s/g, " ");
      }

      var span = this.getDocument().createElement("span");
      span.textContent = element.value.substring(position) || ".";
      div.appendChild(span);
      var rect = element.getBoundingClientRect();
      var doc = document.documentElement;
      var windowLeft = (window.pageXOffset || doc.scrollLeft) - (doc.clientLeft || 0);
      var windowTop = (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
      var coordinates = {
        top: rect.top + windowTop + span.offsetTop + parseInt(computed.borderTopWidth) + parseInt(computed.fontSize) - element.scrollTop,
        left: rect.left + windowLeft + span.offsetLeft + parseInt(computed.borderLeftWidth)
      };
      var windowWidth = window.innerWidth;
      var windowHeight = window.innerHeight;
      var menuDimensions = this.getMenuDimensions();
      var menuIsOffScreen = this.isMenuOffScreen(coordinates, menuDimensions);

      if (menuIsOffScreen.right) {
        coordinates.right = windowWidth - coordinates.left;
        coordinates.left = "auto";
      }

      var parentHeight = this.tribute.menuContainer ? this.tribute.menuContainer.offsetHeight : this.getDocument().body.offsetHeight;

      if (menuIsOffScreen.bottom) {
        var parentRect = this.tribute.menuContainer ? this.tribute.menuContainer.getBoundingClientRect() : this.getDocument().body.getBoundingClientRect();
        var scrollStillAvailable = parentHeight - (windowHeight - parentRect.top);
        coordinates.bottom = scrollStillAvailable + (windowHeight - rect.top - span.offsetTop);
        coordinates.top = "auto";
      }

      menuIsOffScreen = this.isMenuOffScreen(coordinates, menuDimensions);

      if (menuIsOffScreen.left) {
        coordinates.left = windowWidth > menuDimensions.width ? windowLeft + windowWidth - menuDimensions.width : windowLeft;
        delete coordinates.right;
      }

      if (menuIsOffScreen.top) {
        coordinates.top = windowHeight > menuDimensions.height ? windowTop + windowHeight - menuDimensions.height : windowTop;
        delete coordinates.bottom;
      }

      this.getDocument().body.removeChild(div);
      return coordinates;
    }
  }, {
    key: "getContentEditableCaretPosition",
    value: function getContentEditableCaretPosition(selectedNodePosition) {
      var markerTextChar = "﻿";
      var markerEl,
          markerId = "sel_".concat(new Date().getTime(), "_").concat(Math.random().toString().substr(2));
      var range;
      var sel = this.getWindowSelection();
      var prevRange = sel.getRangeAt(0);
      range = this.getDocument().createRange();
      range.setStart(sel.anchorNode, selectedNodePosition);
      range.setEnd(sel.anchorNode, selectedNodePosition);
      range.collapse(false); // Create the marker element containing a single invisible character using DOM methods and insert it

      markerEl = this.getDocument().createElement("span");
      markerEl.id = markerId;
      markerEl.appendChild(this.getDocument().createTextNode(markerTextChar));
      range.insertNode(markerEl);
      sel.removeAllRanges();
      sel.addRange(prevRange);
      var rect = markerEl.getBoundingClientRect();
      var doc = document.documentElement;
      var windowLeft = (window.pageXOffset || doc.scrollLeft) - (doc.clientLeft || 0);
      var windowTop = (window.pageYOffset || doc.scrollTop) - (doc.clientTop || 0);
      var coordinates = {
        left: rect.left + windowLeft,
        top: rect.top + markerEl.offsetHeight + windowTop
      };
      var windowWidth = window.innerWidth;
      var windowHeight = window.innerHeight;
      var menuDimensions = this.getMenuDimensions();
      var menuIsOffScreen = this.isMenuOffScreen(coordinates, menuDimensions);

      if (menuIsOffScreen.right) {
        coordinates.left = "auto";
        coordinates.right = windowWidth - rect.left - windowLeft;
      }

      var parentHeight = this.tribute.menuContainer ? this.tribute.menuContainer.offsetHeight : this.getDocument().body.offsetHeight;

      if (menuIsOffScreen.bottom) {
        var parentRect = this.tribute.menuContainer ? this.tribute.menuContainer.getBoundingClientRect() : this.getDocument().body.getBoundingClientRect();
        var scrollStillAvailable = parentHeight - (windowHeight - parentRect.top);
        coordinates.top = "auto";
        coordinates.bottom = scrollStillAvailable + (windowHeight - rect.top);
      }

      menuIsOffScreen = this.isMenuOffScreen(coordinates, menuDimensions);

      if (menuIsOffScreen.left) {
        coordinates.left = windowWidth > menuDimensions.width ? windowLeft + windowWidth - menuDimensions.width : windowLeft;
        delete coordinates.right;
      }

      if (menuIsOffScreen.top) {
        coordinates.top = windowHeight > menuDimensions.height ? windowTop + windowHeight - menuDimensions.height : windowTop;
        delete coordinates.bottom;
      }

      markerEl.parentNode.removeChild(markerEl);
      return coordinates;
    } // eslint-disable-next-line

  }, {
    key: "scrollIntoView",
    value: function scrollIntoView(elem) {
      var reasonableBuffer = 20,
          clientRect;
      var maxScrollDisplacement = 100;
      var e = this.menu;
      if (typeof e === "undefined") return;

      while (clientRect === undefined || clientRect.height === 0) {
        clientRect = e.getBoundingClientRect();

        if (clientRect.height === 0) {
          e = e.childNodes[0];

          if (e === undefined || !e.getBoundingClientRect) {
            return;
          }
        }
      }

      var elemTop = clientRect.top;
      var elemBottom = elemTop + clientRect.height;

      if (elemTop < 0) {
        window.scrollTo(0, window.pageYOffset + clientRect.top - reasonableBuffer);
      } else if (elemBottom > window.innerHeight) {
        var maxY = window.pageYOffset + clientRect.top - reasonableBuffer;

        if (maxY - window.pageYOffset > maxScrollDisplacement) {
          maxY = window.pageYOffset + maxScrollDisplacement;
        }

        var targetY = window.pageYOffset - (window.innerHeight - elemBottom);

        if (targetY > maxY) {
          targetY = maxY;
        }

        window.scrollTo(0, targetY);
      }
    }
  }]);

  return TributeRange;
}();

var _default = TributeRange;
exports.default = _default;
module.exports = exports.default;

},{}],5:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

// Thanks to https://github.com/mattyork/fuzzy
var TributeSearch =
/*#__PURE__*/
function () {
  function TributeSearch(tribute) {
    _classCallCheck(this, TributeSearch);

    this.tribute = tribute;
    this.tribute.search = this;
  }

  _createClass(TributeSearch, [{
    key: "simpleFilter",
    value: function simpleFilter(pattern, array) {
      var _this = this;

      return array.filter(function (string) {
        return _this.test(pattern, string);
      });
    }
  }, {
    key: "test",
    value: function test(pattern, string) {
      return this.match(pattern, string) !== null;
    }
  }, {
    key: "match",
    value: function match(pattern, string, opts) {
      opts = opts || {}; // eslint-disable-next-line

      var patternIdx = 0,
          // eslint-disable-next-line
      result = [],
          // eslint-disable-next-line
      len = string.length,
          // eslint-disable-next-line
      totalScore = 0,
          // eslint-disable-next-line
      currScore = 0,
          pre = opts.pre || "",
          post = opts.post || "",
          compareString = opts.caseSensitive && string || string.toLowerCase(),
          // eslint-disable-next-line
      ch,
          // eslint-disable-next-line
      compareChar;
      pattern = opts.caseSensitive && pattern || pattern.toLowerCase();
      var patternCache = this.traverse(compareString, pattern, 0, 0, []);

      if (!patternCache) {
        return null;
      }

      return {
        rendered: this.render(string, patternCache.cache, pre, post),
        score: patternCache.score
      };
    }
  }, {
    key: "traverse",
    value: function traverse(string, pattern, stringIndex, patternIndex, patternCache) {
      // if the pattern search at end
      if (pattern.length === patternIndex) {
        // calculate score and copy the cache containing the indices where it's found
        return {
          score: this.calculateScore(patternCache),
          cache: patternCache.slice()
        };
      } // if string at end or remaining pattern > remaining string


      if (string.length === stringIndex || pattern.length - patternIndex > string.length - stringIndex) {
        return undefined;
      }

      var c = pattern[patternIndex];
      var index = string.indexOf(c, stringIndex);
      var best, temp;

      while (index > -1) {
        patternCache.push(index);
        temp = this.traverse(string, pattern, index + 1, patternIndex + 1, patternCache);
        patternCache.pop(); // if downstream traversal failed, return best answer so far

        if (!temp) {
          return best;
        }

        if (!best || best.score < temp.score) {
          best = temp;
        }

        index = string.indexOf(c, index + 1);
      }

      return best;
    }
  }, {
    key: "calculateScore",
    value: function calculateScore(patternCache) {
      var score = 0;
      var temp = 1;
      patternCache.forEach(function (index, i) {
        if (i > 0) {
          if (patternCache[i - 1] + 1 === index) {
            temp += temp + 1;
          } else {
            temp = 1;
          }
        }

        score += temp;
      });
      return score;
    }
  }, {
    key: "render",
    value: function render(string, indices, pre, post) {
      var rendered = string.substring(0, indices[0]);
      indices.forEach(function (index, i) {
        rendered += pre + string[index] + post + string.substring(index + 1, indices[i + 1] ? indices[i + 1] : string.length);
      });
      return rendered;
    }
  }, {
    key: "filter",
    value: function filter(pattern, arr, opts) {
      var _this2 = this;

      opts = opts || {};
      return arr // eslint-disable-next-line
      .reduce(function (prev, element, idx, arr) {
        var str = element;

        if (opts.extract) {
          str = opts.extract(element);

          if (!str) {
            // take care of undefineds / nulls / etc.
            str = "";
          }
        }

        var rendered = _this2.match(pattern, str, opts);

        if (rendered != null) {
          prev[prev.length] = {
            string: rendered.rendered,
            score: rendered.score,
            index: idx,
            original: element
          };
        }

        return prev;
      }, []).sort(function (a, b) {
        var compare = b.score - a.score;
        if (compare) return compare;
        return a.index - b.index;
      });
    }
  }]);

  return TributeSearch;
}();

var _default = TributeSearch;
exports.default = _default;
module.exports = exports.default;

},{}],6:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _Tribute = _interopRequireDefault(require("./Tribute"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/**
 * Tribute.js
 * Native ES6 JavaScript @mention Plugin
 **/
var _default = _Tribute.default;
exports.default = _default;
module.exports = exports.default;

},{"./Tribute":1}],7:[function(require,module,exports){
"use strict";

if (!Array.prototype.find) {
  Array.prototype.find = function (predicate) {
    if (this === null) {
      throw new TypeError("Array.prototype.find called on null or undefined");
    }

    if (typeof predicate !== "function") {
      throw new TypeError("predicate must be a function");
    }

    var list = Object(this);
    var length = list.length >>> 0;
    var thisArg = arguments[1];
    var value;

    for (var i = 0; i < length; i++) {
      value = list[i];

      if (predicate.call(thisArg, value, i, list)) {
        return value;
      }
    }

    return undefined;
  };
}

if (window && typeof window.CustomEvent !== "function") {
  // eslint-disable-next-line
  var CustomEvent = function CustomEvent(event, params) {
    params = params || {
      bubbles: false,
      cancelable: false,
      detail: undefined
    };
    var evt = document.createEvent("CustomEvent");
    evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
    return evt;
  };

  if (typeof window.Event !== "undefined") {
    CustomEvent.prototype = window.Event.prototype;
  }

  window.CustomEvent = CustomEvent;
}

},{}]},{},[6])(6)
});

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL25vZGVfbW9kdWxlcy9icm93c2VyLXBhY2svX3ByZWx1ZGUuanMiLCJzcmMvVHJpYnV0ZS5qcyIsInNyYy9UcmlidXRlRXZlbnRzLmpzIiwic3JjL1RyaWJ1dGVNZW51RXZlbnRzLmpzIiwic3JjL1RyaWJ1dGVSYW5nZS5qcyIsInNyYy9UcmlidXRlU2VhcmNoLmpzIiwic3JjL2luZGV4LmpzIiwic3JjL3V0aWxzLmpzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBOzs7Ozs7OztBQ0NBOztBQUNBOztBQUNBOztBQUNBOztBQUNBOzs7Ozs7Ozs7O0lBRU0sTzs7O0FBQ0YseUJBeUJHO0FBQUE7O0FBQUEsMkJBeEJDLE1Bd0JEO0FBQUEsUUF4QkMsTUF3QkQsNEJBeEJVLElBd0JWO0FBQUEsMkJBdkJDLE1BdUJEO0FBQUEsUUF2QkMsTUF1QkQsNEJBdkJVLElBdUJWO0FBQUEsZ0NBdEJDLFdBc0JEO0FBQUEsUUF0QkMsV0FzQkQsaUNBdEJlLFdBc0JmO0FBQUEsNEJBckJDLE9BcUJEO0FBQUEsUUFyQkMsT0FxQkQsNkJBckJXLEdBcUJYO0FBQUEscUNBcEJDLGdCQW9CRDtBQUFBLFFBcEJDLGdCQW9CRCxzQ0FwQm9CLEtBb0JwQjtBQUFBLG1DQW5CQyxjQW1CRDtBQUFBLFFBbkJDLGNBbUJELG9DQW5Ca0IsSUFtQmxCO0FBQUEscUNBbEJDLGdCQWtCRDtBQUFBLFFBbEJDLGdCQWtCRCxzQ0FsQm9CLElBa0JwQjtBQUFBLDJCQWpCQyxNQWlCRDtBQUFBLFFBakJDLE1BaUJELDRCQWpCVSxLQWlCVjtBQUFBLDZCQWhCQyxRQWdCRDtBQUFBLFFBaEJDLFFBZ0JELDhCQWhCWSxPQWdCWjtBQUFBLCtCQWZDLFVBZUQ7QUFBQSxRQWZDLFVBZUQsZ0NBZmMsSUFlZDtBQUFBLGtDQWRDLGFBY0Q7QUFBQSxRQWRDLGFBY0QsbUNBZGlCLElBY2pCO0FBQUEsb0NBYkMsZUFhRDtBQUFBLFFBYkMsZUFhRCxxQ0FibUIsSUFhbkI7QUFBQSxvQ0FaQyxlQVlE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Z2VuZXJhdGVkLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXNDb250ZW50IjpbIihmdW5jdGlvbigpe2Z1bmN0aW9uIHIoZSxuLHQpe2Z1bmN0aW9uIG8oaSxmKXtpZighbltpXSl7aWYoIWVbaV0pe3ZhciBjPVwiZnVuY3Rpb25cIj09dHlwZW9mIHJlcXVpcmUmJnJlcXVpcmU7aWYoIWYmJmMpcmV0dXJuIGMoaSwhMCk7aWYodSlyZXR1cm4gdShpLCEwKTt2YXIgYT1uZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiK2krXCInXCIpO3Rocm93IGEuY29kZT1cIk1PRFVMRV9OT1RfRk9VTkRcIixhfXZhciBwPW5baV09e2V4cG9ydHM6e319O2VbaV1bMF0uY2FsbChwLmV4cG9ydHMsZnVuY3Rpb24ocil7dmFyIG49ZVtpXVsxXVtyXTtyZXR1cm4gbyhufHxyKX0scCxwLmV4cG9ydHMscixlLG4sdCl9cmV0dXJuIG5baV0uZXhwb3J0c31mb3IodmFyIHU9XCJmdW5jdGlvblwiPT10eXBlb2YgcmVxdWlyZSYmcmVxdWlyZSxpPTA7aTx0Lmxlbmd0aDtpKyspbyh0W2ldKTtyZXR1cm4gb31yZXR1cm4gcn0pKCkiLCIvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmVcbmltcG9ydCBUcmlidXRlVXRpbHMgZnJvbSBcIi4vdXRpbHNcIjtcbmltcG9ydCBUcmlidXRlRXZlbnRzIGZyb20gXCIuL1RyaWJ1dGVFdmVudHNcIjtcbmltcG9ydCBUcmlidXRlTWVudUV2ZW50cyBmcm9tIFwiLi9UcmlidXRlTWVudUV2ZW50c1wiO1xuaW1wb3J0IFRyaWJ1dGVSYW5nZSBmcm9tIFwiLi9UcmlidXRlUmFuZ2VcIjtcbmltcG9ydCBUcmlidXRlU2VhcmNoIGZyb20gXCIuL1RyaWJ1dGVTZWFyY2hcIjtcblxuY2xhc3MgVHJpYnV0ZSB7XG4gICAgY29uc3RydWN0b3Ioe1xuICAgICAgICB2YWx1ZXMgPSBudWxsLFxuICAgICAgICBpZnJhbWUgPSBudWxsLFxuICAgICAgICBzZWxlY3RDbGFzcyA9IFwiaGlnaGxpZ2h0XCIsXG4gICAgICAgIHRyaWdnZXIgPSBcIkBcIixcbiAgICAgICAgYXV0b2NvbXBsZXRlTW9kZSA9IGZhbHNlLFxuICAgICAgICBzZWxlY3RUZW1wbGF0ZSA9IG51bGwsXG4gICAgICAgIG1lbnVJdGVtVGVtcGxhdGUgPSBudWxsLFxuICAgICAgICBsb29rdXAgPSBcImtleVwiLFxuICAgICAgICBmaWxsQXR0ciA9IFwidmFsdWVcIixcbiAgICAgICAgY29sbGVjdGlvbiA9IG51bGwsXG4gICAgICAgIG1lbnVDb250YWluZXIgPSBudWxsLFxuICAgICAgICBzY3JvbGxDb250YWluZXIgPSBudWxsLFxuICAgICAgICBub01hdGNoVGVtcGxhdGUgPSBudWxsLFxuICAgICAgICBoZWFkZXJUZW1wbGF0ZSA9IG51bGwsXG4gICAgICAgIHJlcXVpcmVMZWFkaW5nU3BhY2UgPSB0cnVlLFxuICAgICAgICBhbGxvd1NwYWNlcyA9IGZhbHNlLFxuICAgICAgICByZXBsYWNlVGV4dFN1ZmZpeCA9IG51bGwsXG4gICAgICAgIHBvc2l0aW9uTWVudSA9IHRydWUsXG4gICAgICAgIHNwYWNlU2VsZWN0c01hdGNoID0gZmFsc2UsXG4gICAgICAgIHNlbGVjdFdpdGhDb21tYSA9IGZhbHNlLFxuICAgICAgICBzZWFyY2hPcHRzID0ge30sXG4gICAgICAgIGVkaXRvciA9IHt9LFxuICAgICAgICBpc1ZhbGlkU2VsZWN0aW9uID0gbnVsbCxcbiAgICAgICAgbWVudUl0ZW1MaW1pdCA9IG51bGwsXG4gICAgfSkge1xuICAgICAgICB0aGlzLmF1dG9jb21wbGV0ZU1vZGUgPSBhdXRvY29tcGxldGVNb2RlO1xuICAgICAgICB0aGlzLm1lbnVTZWxlY3RlZCA9IDA7XG4gICAgICAgIHRoaXMuY3VycmVudCA9IHt9O1xuICAgICAgICB0aGlzLmlucHV0RXZlbnQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5pc0FjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLm1lbnVDb250YWluZXIgPSBtZW51Q29udGFpbmVyO1xuICAgICAgICB0aGlzLnNjcm9sbENvbnRhaW5lciA9IHNjcm9sbENvbnRhaW5lcjtcbiAgICAgICAgdGhpcy5hbGxvd1NwYWNlcyA9IGFsbG93U3BhY2VzO1xuICAgICAgICB0aGlzLnJlcGxhY2VUZXh0U3VmZml4ID0gcmVwbGFjZVRleHRTdWZmaXg7XG4gICAgICAgIHRoaXMucG9zaXRpb25NZW51ID0gcG9zaXRpb25NZW51O1xuICAgICAgICB0aGlzLmhhc1RyYWlsaW5nU3BhY2UgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zcGFjZVNlbGVjdHNNYXRjaCA9IHNwYWNlU2VsZWN0c01hdGNoO1xuICAgICAgICB0aGlzLnNlbGVjdFdpdGhDb21tYSA9IHNlbGVjdFdpdGhDb21tYTtcbiAgICAgICAgdGhpcy5pbnZhbGlkRXZlbnQgPSBkb2N1bWVudC5jcmVhdGVFdmVudChcIkV2ZW50XCIpO1xuICAgICAgICB0aGlzLmludmFsaWRFdmVudC5pbml0RXZlbnQoXCJpbnZhbGlkXCIsIHRydWUsIHRydWUpO1xuXG4gICAgICAgIGlmICh0aGlzLmF1dG9jb21wbGV0ZU1vZGUpIHtcbiAgICAgICAgICAgIHRyaWdnZXIgPSBcIlwiO1xuICAgICAgICAgICAgYWxsb3dTcGFjZXMgPSBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh2YWx1ZXMpIHtcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdGlvbiA9IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIC8vIHN5bWJvbCB0aGF0IHN0YXJ0cyB0aGUgbG9va3VwXG4gICAgICAgICAgICAgICAgICAgIHRyaWdnZXI6IHRyaWdnZXIsXG5cbiAgICAgICAgICAgICAgICAgICAgLy8gaXMgaXQgd3JhcHBlZCBpbiBhbiBpZnJhbWVcbiAgICAgICAgICAgICAgICAgICAgaWZyYW1lOiBpZnJhbWUsXG5cbiAgICAgICAgICAgICAgICAgICAgLy8gY2xhc3MgYXBwbGllZCB0byBzZWxlY3RlZCBpdGVtXG4gICAgICAgICAgICAgICAgICAgIHNlbGVjdENsYXNzOiBzZWxlY3RDbGFzcyxcblxuICAgICAgICAgICAgICAgICAgICAvLyBmdW5jdGlvbiBjYWxsZWQgb24gc2VsZWN0IHRoYXQgcmV0dW5zIHRoZSBjb250ZW50IHRvIGluc2VydFxuICAgICAgICAgICAgICAgICAgICBzZWxlY3RUZW1wbGF0ZTogKHNlbGVjdFRlbXBsYXRlIHx8IFRyaWJ1dGUuZGVmYXVsdFNlbGVjdFRlbXBsYXRlKS5iaW5kKHRoaXMpLFxuXG4gICAgICAgICAgICAgICAgICAgIC8vIGZ1bmN0aW9uIGNhbGxlZCB0aGF0IHJldHVybnMgY29udGVudCBmb3IgYW4gaXRlbVxuICAgICAgICAgICAgICAgICAgICBtZW51SXRlbVRlbXBsYXRlOiAobWVudUl0ZW1UZW1wbGF0ZSB8fCBUcmlidXRlLmRlZmF1bHRNZW51SXRlbVRlbXBsYXRlKS5iaW5kKHRoaXMpLFxuXG4gICAgICAgICAgICAgICAgICAgIC8vIGZ1bmN0aW9uIGNhbGxlZCB3aGVuIG1lbnUgaXMgZW1wdHksIGRpc2FibGVzIGhpZGluZyBvZiBtZW51LlxuICAgICAgICAgICAgICAgICAgICBub01hdGNoVGVtcGxhdGU6ICh0ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgdCA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHQuYmluZCh0aGlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBub01hdGNoVGVtcGxhdGUgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFwiXCI7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICB9KShub01hdGNoVGVtcGxhdGUpLFxuXG4gICAgICAgICAgICAgICAgICAgIGhlYWRlclRlbXBsYXRlOiAodCA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAodHlwZW9mIHQgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0LmJpbmQodGhpcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVhZGVyVGVtcGxhdGUgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFwiXCI7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICB9KShoZWFkZXJUZW1wbGF0ZSksXG5cbiAgICAgICAgICAgICAgICAgICAgLy8gY29sdW1uIHRvIHNlYXJjaCBhZ2FpbnN0IGluIHRoZSBvYmplY3RcbiAgICAgICAgICAgICAgICAgICAgbG9va3VwOiBsb29rdXAsXG5cbiAgICAgICAgICAgICAgICAgICAgLy8gY29sdW1uIHRoYXQgY29udGFpbnMgdGhlIGNvbnRlbnQgdG8gaW5zZXJ0IGJ5IGRlZmF1bHRcbiAgICAgICAgICAgICAgICAgICAgZmlsbEF0dHI6IGZpbGxBdHRyLFxuXG4gICAgICAgICAgICAgICAgICAgIC8vIGFycmF5IG9mIG9iamVjdHMgb3IgYSBmdW5jdGlvbiByZXR1cm5pbmcgYW4gYXJyYXkgb2Ygb2JqZWN0c1xuICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IHZhbHVlcyxcblxuICAgICAgICAgICAgICAgICAgICByZXF1aXJlTGVhZGluZ1NwYWNlOiByZXF1aXJlTGVhZGluZ1NwYWNlLFxuXG4gICAgICAgICAgICAgICAgICAgIHNlYXJjaE9wdHM6IHNlYXJjaE9wdHMsXG5cbiAgICAgICAgICAgICAgICAgICAgZWRpdG9yOiBlZGl0b3IsXG5cbiAgICAgICAgICAgICAgICAgICAgc2VsZWN0V2l0aENvbW1hOiBzZWxlY3RXaXRoQ29tbWEsXG5cbiAgICAgICAgICAgICAgICAgICAgaXNWYWxpZFNlbGVjdGlvbjogKHQgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGVvZiB0ID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdC5iaW5kKHRoaXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzVmFsaWRTZWxlY3Rpb24gfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFwiXCI7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfS5iaW5kKHRoaXMpXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICB9KShpc1ZhbGlkU2VsZWN0aW9uKSxcblxuICAgICAgICAgICAgICAgICAgICBtZW51SXRlbUxpbWl0OiBtZW51SXRlbUxpbWl0LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdO1xuICAgICAgICB9IGVsc2UgaWYgKGNvbGxlY3Rpb24pIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmF1dG9jb21wbGV0ZU1vZGUpIGNvbnNvbGUud2FybihcIlRyaWJ1dGUgaW4gYXV0b2NvbXBsZXRlIG1vZGUgZG9lcyBub3Qgd29yayBmb3IgY29sbGVjdGlvbnNcIik7XG4gICAgICAgICAgICB0aGlzLmNvbGxlY3Rpb24gPSBjb2xsZWN0aW9uLm1hcChpdGVtID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyOiBpdGVtLnRyaWdnZXIgfHwgdHJpZ2dlcixcbiAgICAgICAgICAgICAgICAgICAgaWZyYW1lOiBpdGVtLmlmcmFtZSB8fCBpZnJhbWUsXG4gICAgICAgICAgICAgICAgICAgIHNlbGVjdENsYXNzOiBpdGVtLnNlbGVjdENsYXNzIHx8IHNlbGVjdENsYXNzLFxuICAgICAgICAgICAgICAgICAgICBzZWxlY3RUZW1wbGF0ZTogKGl0ZW0uc2VsZWN0VGVtcGxhdGUgfHwgVHJpYnV0ZS5kZWZhdWx0U2VsZWN0VGVtcGxhdGUpLmJpbmQodGhpcyksXG4gICAgICAgICAgICAgICAgICAgIG1lbnVJdGVtVGVtcGxhdGU6IChpdGVtLm1lbnVJdGVtVGVtcGxhdGUgfHwgVHJpYnV0ZS5kZWZhdWx0TWVudUl0ZW1UZW1wbGF0ZSkuYmluZCh0aGlzKSxcbiAgICAgICAgICAgICAgICAgICAgLy8gZnVuY3Rpb24gY2FsbGVkIHdoZW4gbWVudSBpcyBlbXB0eSwgZGlzYWJsZXMgaGlkaW5nIG9mIG1lbnUuXG4gICAgICAgICAgICAgICAgICAgIG5vTWF0Y2hUZW1wbGF0ZTogKHQgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGVvZiB0ID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdC5iaW5kKHRoaXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgfSkobm9NYXRjaFRlbXBsYXRlKSxcbiAgICAgICAgICAgICAgICAgICAgaGVhZGVyVGVtcGxhdGU6ICh0ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgdCA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHQuYmluZCh0aGlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICAgICAgICAgIH0pKGhlYWRlclRlbXBsYXRlKSxcbiAgICAgICAgICAgICAgICAgICAgbG9va3VwOiBpdGVtLmxvb2t1cCB8fCBsb29rdXAsXG4gICAgICAgICAgICAgICAgICAgIGZpbGxBdHRyOiBpdGVtLmZpbGxBdHRyIHx8IGZpbGxBdHRyLFxuICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IGl0ZW0udmFsdWVzLFxuICAgICAgICAgICAgICAgICAgICByZXF1aXJlTGVhZGluZ1NwYWNlOiBpdGVtLnJlcXVpcmVMZWFkaW5nU3BhY2UsXG4gICAgICAgICAgICAgICAgICAgIHNlYXJjaE9wdHM6IGl0ZW0uc2VhcmNoT3B0cyB8fCBzZWFyY2hPcHRzLFxuICAgICAgICAgICAgICAgICAgICBlZGl0b3I6IGl0ZW0uZWRpdG9yIHx8IGVkaXRvcixcbiAgICAgICAgICAgICAgICAgICAgaXNWYWxpZFNlbGVjdGlvbjogKHQgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHR5cGVvZiB0ID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdC5iaW5kKHRoaXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgfSkoaXNWYWxpZFNlbGVjdGlvbiksXG4gICAgICAgICAgICAgICAgICAgIG1lbnVJdGVtTGltaXQ6IGl0ZW0ubWVudUl0ZW1MaW1pdCB8fCBtZW51SXRlbUxpbWl0LFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIltUcmlidXRlXSBObyBjb2xsZWN0aW9uIHNwZWNpZmllZC5cIik7XG4gICAgICAgIH1cblxuICAgICAgICBuZXcgVHJpYnV0ZVJhbmdlKHRoaXMpO1xuICAgICAgICBuZXcgVHJpYnV0ZUV2ZW50cyh0aGlzKTtcbiAgICAgICAgbmV3IFRyaWJ1dGVNZW51RXZlbnRzKHRoaXMpO1xuICAgICAgICBuZXcgVHJpYnV0ZVNlYXJjaCh0aGlzKTtcbiAgICB9XG5cbiAgICBzdGF0aWMgZGVmYXVsdFNlbGVjdFRlbXBsYXRlKGl0ZW0pIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpdGVtID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gbnVsbDtcbiAgICAgICAgaWYgKHRoaXMucmFuZ2UuaXNDb250ZW50RWRpdGFibGUodGhpcy5jdXJyZW50LmVsZW1lbnQpKSB7XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICc8c3BhbiBjbGFzcz1cInRyaWJ1dGUtbWVudGlvblwiPicgK1xuICAgICAgICAgICAgICAgICh0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi50cmlnZ2VyICsgaXRlbS5vcmlnaW5hbFt0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi5maWxsQXR0cl0pICtcbiAgICAgICAgICAgICAgICBcIjwvc3Bhbj5cIlxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi50cmlnZ2VyICsgaXRlbS5vcmlnaW5hbFt0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi5maWxsQXR0cl07XG4gICAgfVxuXG4gICAgc3RhdGljIGRlZmF1bHRNZW51SXRlbVRlbXBsYXRlKG1hdGNoSXRlbSkge1xuICAgICAgICByZXR1cm4gbWF0Y2hJdGVtLnN0cmluZztcbiAgICB9XG5cbiAgICBzdGF0aWMgaW5wdXRUeXBlcygpIHtcbiAgICAgICAgcmV0dXJuIFtcIlRFWFRBUkVBXCIsIFwiSU5QVVRcIl07XG4gICAgfVxuXG4gICAgdHJpZ2dlcnMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmNvbGxlY3Rpb24ubWFwKGNvbmZpZyA9PiB7XG4gICAgICAgICAgICByZXR1cm4gY29uZmlnLnRyaWdnZXI7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGF0dGFjaChlbCwgZWRpdG9yKSB7XG4gICAgICAgIGlmICghZWwpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIltUcmlidXRlXSBNdXN0IHBhc3MgaW4gYSBET00gbm9kZSBvciBOb2RlTGlzdC5cIik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDaGVjayBpZiBpdCBpcyBhIGpRdWVyeSBjb2xsZWN0aW9uXG4gICAgICAgIGlmICh0eXBlb2YgalF1ZXJ5ICE9PSBcInVuZGVmaW5lZFwiICYmIGVsIGluc3RhbmNlb2Ygd2luZG93LmpRdWVyeSkge1xuICAgICAgICAgICAgZWwgPSBlbC5nZXQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElzIGVsIGFuIEFycmF5L0FycmF5LWxpa2Ugb2JqZWN0P1xuICAgICAgICBpZiAoZWwuY29uc3RydWN0b3IgPT09IE5vZGVMaXN0IHx8IGVsLmNvbnN0cnVjdG9yID09PSBIVE1MQ29sbGVjdGlvbiB8fCBlbC5jb25zdHJ1Y3RvciA9PT0gQXJyYXkpIHtcbiAgICAgICAgICAgIGxldCBsZW5ndGggPSBlbC5sZW5ndGg7XG4gICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5fYXR0YWNoKGVsW2ldKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuX2F0dGFjaChlbCwgZWRpdG9yKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIF9hdHRhY2goZWwsIGVkaXRvcikge1xuICAgICAgICBpZiAoZWwuaGFzQXR0cmlidXRlKFwiZGF0YS10cmlidXRlXCIpKSB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oXCJUcmlidXRlIHdhcyBhbHJlYWR5IGJvdW5kIHRvIFwiICsgZWwubm9kZU5hbWUpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5lbnN1cmVFZGl0YWJsZShlbCk7XG4gICAgICAgIHRoaXMuZXZlbnRzLmJpbmQoZWwsIGVkaXRvcik7XG5cbiAgICAgICAgaWYgKHRoaXMuc2Nyb2xsQ29udGFpbmVyKSB7XG4gICAgICAgICAgICB0aGlzLnNjcm9sbENvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKFwic2Nyb2xsXCIsIHRoaXMuc2Nyb2xsRXZlbnQuYmluZCh0aGlzKSk7XG4gICAgICAgIH1cblxuICAgICAgICBlbC5zZXRBdHRyaWJ1dGUoXCJkYXRhLXRyaWJ1dGVcIiwgdHJ1ZSk7XG4gICAgfVxuXG4gICAgc2Nyb2xsRXZlbnQoZSkge1xuICAgICAgICB0aGlzLmV2ZW50cy5zY3JvbGwodGhpcywgZSk7XG4gICAgfVxuXG4gICAgZW5zdXJlRWRpdGFibGUoZWxlbWVudCkge1xuICAgICAgICBpZiAoVHJpYnV0ZS5pbnB1dFR5cGVzKCkuaW5kZXhPZihlbGVtZW50Lm5vZGVOYW1lKSA9PT0gLTEpIHtcbiAgICAgICAgICAgIGlmIChlbGVtZW50LmNvbnRlbnRFZGl0YWJsZSkge1xuICAgICAgICAgICAgICAgIGVsZW1lbnQuY29udGVudEVkaXRhYmxlID0gdHJ1ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiW1RyaWJ1dGVdIENhbm5vdCBiaW5kIHRvIFwiICsgZWxlbWVudC5ub2RlTmFtZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjcmVhdGVNZW51KCkge1xuICAgICAgICBsZXQgd3JhcHBlciA9IHRoaXMucmFuZ2UuZ2V0RG9jdW1lbnQoKS5jcmVhdGVFbGVtZW50KFwiZGl2XCIpLFxuICAgICAgICAgICAgdWwgPSB0aGlzLnJhbmdlLmdldERvY3VtZW50KCkuY3JlYXRlRWxlbWVudChcInVsXCIpO1xuXG4gICAgICAgIHdyYXBwZXIuY2xhc3NOYW1lID0gXCJ0cmlidXRlLWNvbnRhaW5lclwiO1xuICAgICAgICB3cmFwcGVyLmFwcGVuZENoaWxkKHVsKTtcblxuICAgICAgICBpZiAodGhpcy5tZW51Q29udGFpbmVyKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5tZW51Q29udGFpbmVyLmFwcGVuZENoaWxkKHdyYXBwZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRoaXMucmFuZ2UuZ2V0RG9jdW1lbnQoKS5ib2R5LmFwcGVuZENoaWxkKHdyYXBwZXIpO1xuICAgIH1cblxuICAgIHNob3dNZW51Rm9yKGVsZW1lbnQsIHNjcm9sbFRvKSB7XG4gICAgICAgIC8vIE9ubHkgcHJvY2VlZCBpZiBtZW51IGlzbid0IGFscmVhZHkgc2hvd24gZm9yIHRoZSBjdXJyZW50IGVsZW1lbnQgJiBtZW50aW9uVGV4dFxuICAgICAgICBpZiAoXG4gICAgICAgICAgICB0aGlzLmlzQWN0aXZlICYmXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnQuZWxlbWVudCA9PT0gZWxlbWVudCAmJlxuICAgICAgICAgICAgdGhpcy5jdXJyZW50Lm1lbnRpb25UZXh0ID09PSB0aGlzLmN1cnJlbnRNZW50aW9uVGV4dFNuYXBzaG90XG4gICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY3VycmVudE1lbnRpb25UZXh0U25hcHNob3QgPSB0aGlzLmN1cnJlbnQubWVudGlvblRleHQ7XG5cbiAgICAgICAgLy8gY3JlYXRlIHRoZSBtZW51IGlmIGl0IGRvZXNuJ3QgZXhpc3QuXG4gICAgICAgIGlmICghdGhpcy5tZW51KSB7XG4gICAgICAgICAgICB0aGlzLm1lbnUgPSB0aGlzLmNyZWF0ZU1lbnUoKTtcbiAgICAgICAgICAgIGVsZW1lbnQudHJpYnV0ZU1lbnUgPSB0aGlzLm1lbnU7XG4gICAgICAgICAgICB0aGlzLm1lbnVFdmVudHMuYmluZCh0aGlzLm1lbnUpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5pc0FjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMubWVudVNlbGVjdGVkID0gMDtcblxuICAgICAgICBpZiAoIXRoaXMuY3VycmVudC5tZW50aW9uVGV4dCkge1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50Lm1lbnRpb25UZXh0ID0gXCJcIjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHByb2Nlc3NWYWx1ZXMgPSAodmFsdWVzLCB0ZXh0KSA9PiB7XG4gICAgICAgICAgICAvLyBUcmlidXRlIG1heSBub3QgYmUgYWN0aXZlIGFueSBtb3JlIGJ5IHRoZSB0aW1lIHRoZSB2YWx1ZSBjYWxsYmFjayByZXR1cm5zXG4gICAgICAgICAgICBpZiAoIXRoaXMuaXNBY3RpdmUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGxldCBpdGVtcyA9IHRoaXMuc2VhcmNoLmZpbHRlcih0aGlzLmN1cnJlbnQubWVudGlvblRleHQsIHZhbHVlcywge1xuICAgICAgICAgICAgICAgIHByZTogdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uc2VhcmNoT3B0cy5wcmUgfHwgXCI8c3Bhbj5cIixcbiAgICAgICAgICAgICAgICBwb3N0OiB0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi5zZWFyY2hPcHRzLnBvc3QgfHwgXCI8L3NwYW4+XCIsXG4gICAgICAgICAgICAgICAgZXh0cmFjdDogZWwgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZW9mIHRoaXMuY3VycmVudC5jb2xsZWN0aW9uLmxvb2t1cCA9PT0gXCJzdHJpbmdcIikge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGVsW3RoaXMuY3VycmVudC5jb2xsZWN0aW9uLmxvb2t1cF07XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoaXMuY3VycmVudC5jb2xsZWN0aW9uLmxvb2t1cCA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24ubG9va3VwKGVsLCB0aGlzLmN1cnJlbnQubWVudGlvblRleHQpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBsb29rdXAgYXR0cmlidXRlLCBsb29rdXAgbXVzdCBiZSBzdHJpbmcgb3IgZnVuY3Rpb24uXCIpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnQuZmlsdGVyZWRJdGVtcyA9IGl0ZW1zO1xuXG4gICAgICAgICAgICBsZXQgdWwgPSB0aGlzLm1lbnUucXVlcnlTZWxlY3RvcihcInVsXCIpO1xuXG4gICAgICAgICAgICB0aGlzLnJhbmdlLnBvc2l0aW9uTWVudUF0Q2FyZXQoc2Nyb2xsVG8pO1xuXG4gICAgICAgICAgICBpZiAodGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uaGVhZGVyVGVtcGxhdGUgJiYgdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uaGVhZGVyVGVtcGxhdGUodGV4dCkpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBoZWFkZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICAgICAgICAgIGhlYWRlci5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcImhlYWRlclwiKTtcbiAgICAgICAgICAgICAgICBoZWFkZXIuaW5uZXJIVE1MID0gdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uaGVhZGVyVGVtcGxhdGUodGV4dCk7XG4gICAgICAgICAgICAgICAgY29uc3Qgb2xkSGVhZGVyID0gdGhpcy5tZW51LnF1ZXJ5U2VsZWN0b3IoXCIuaGVhZGVyXCIpO1xuICAgICAgICAgICAgICAgIGlmIChvbGRIZWFkZXIgJiYgb2xkSGVhZGVyLnJlbW92ZSkge1xuICAgICAgICAgICAgICAgICAgICBvbGRIZWFkZXIucmVtb3ZlKCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChvbGRIZWFkZXIgJiYgIW9sZEhlYWRlci5yZW1vdmUpIHtcbiAgICAgICAgICAgICAgICAgICAgb2xkSGVhZGVyLnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQob2xkSGVhZGVyKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5tZW51Lmluc2VydEJlZm9yZShoZWFkZXIsIHRoaXMubWVudS5jaGlsZE5vZGVzWzBdKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKCFpdGVtcy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICBsZXQgbm9NYXRjaEV2ZW50ID0gbmV3IEN1c3RvbUV2ZW50KFwidHJpYnV0ZS1uby1tYXRjaFwiLCB7IGRldGFpbDogdGhpcy5tZW51IH0pO1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudC5lbGVtZW50LmRpc3BhdGNoRXZlbnQobm9NYXRjaEV2ZW50KTtcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuY3VycmVudC5jb2xsZWN0aW9uLm5vTWF0Y2hUZW1wbGF0ZSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmhpZGVNZW51KCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdWwuaW5uZXJIVE1MID0gdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24ubm9NYXRjaFRlbXBsYXRlKCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodGhpcy5jdXJyZW50LmNvbGxlY3Rpb24ubWVudUl0ZW1MaW1pdCkge1xuICAgICAgICAgICAgICAgIGl0ZW1zID0gaXRlbXMuc2xpY2UoMCwgdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24ubWVudUl0ZW1MaW1pdCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHVsLmlubmVySFRNTCA9IFwiXCI7XG4gICAgICAgICAgICBsZXQgZnJhZ21lbnQgPSB0aGlzLnJhbmdlLmdldERvY3VtZW50KCkuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuXG4gICAgICAgICAgICBpdGVtcy5mb3JFYWNoKChpdGVtLCBpbmRleCkgPT4ge1xuICAgICAgICAgICAgICAgIGxldCBsaSA9IHRoaXMucmFuZ2UuZ2V0RG9jdW1lbnQoKS5jcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgICAgICAgICAgICAgbGkuc2V0QXR0cmlidXRlKFwiZGF0YS1pbmRleFwiLCBpbmRleCk7XG4gICAgICAgICAgICAgICAgbGkuYWRkRXZlbnRMaXN0ZW5lcihcIm1vdXNlbW92ZVwiLCBlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGxpID0gZS50YXJnZXQ7XG4gICAgICAgICAgICAgICAgICAgIGxldCBpbmRleCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBsaS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIpIHx8IChsaS5wYXJlbnROb2RlICYmIGxpLnBhcmVudE5vZGUuZ2V0QXR0cmlidXRlKFwiZGF0YS1pbmRleFwiKSk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChlLm1vdmVtZW50WSAhPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5ldmVudHMuc2V0QWN0aXZlTGkoaW5kZXgpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMubWVudVNlbGVjdGVkID09PSBpbmRleCkge1xuICAgICAgICAgICAgICAgICAgICBsaS5jbGFzc05hbWUgPSB0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi5zZWxlY3RDbGFzcztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGkuaW5uZXJIVE1MID0gdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24ubWVudUl0ZW1UZW1wbGF0ZShpdGVtKTtcbiAgICAgICAgICAgICAgICBmcmFnbWVudC5hcHBlbmRDaGlsZChsaSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHVsLmFwcGVuZENoaWxkKGZyYWdtZW50KTtcbiAgICAgICAgfTtcblxuICAgICAgICBpZiAodHlwZW9mIHRoaXMuY3VycmVudC5jb2xsZWN0aW9uLnZhbHVlcyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgICB0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi52YWx1ZXModGhpcy5jdXJyZW50Lm1lbnRpb25UZXh0LCBwcm9jZXNzVmFsdWVzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHByb2Nlc3NWYWx1ZXModGhpcy5jdXJyZW50LmNvbGxlY3Rpb24udmFsdWVzLCB0aGlzLmN1cnJlbnQubWVudGlvblRleHQpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubWVudS5xdWVyeVNlbGVjdG9yKFwidWxcIikuc2Nyb2xsVG9wID0gMDtcbiAgICB9XG5cbiAgICBzaG93TWVudUZvckNvbGxlY3Rpb24oZWxlbWVudCwgY29sbGVjdGlvbkluZGV4KSB7XG4gICAgICAgIGlmIChlbGVtZW50ICE9PSBkb2N1bWVudC5hY3RpdmVFbGVtZW50KSB7XG4gICAgICAgICAgICB0aGlzLnBsYWNlQ2FyZXRBdEVuZChlbGVtZW50KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuY3VycmVudC5jb2xsZWN0aW9uID0gdGhpcy5jb2xsZWN0aW9uW2NvbGxlY3Rpb25JbmRleCB8fCAwXTtcbiAgICAgICAgdGhpcy5jdXJyZW50LmV4dGVybmFsVHJpZ2dlciA9IHRydWU7XG4gICAgICAgIHRoaXMuY3VycmVudC5lbGVtZW50ID0gZWxlbWVudDtcblxuICAgICAgICBpZiAoZWxlbWVudC5pc0NvbnRlbnRFZGl0YWJsZSkgdGhpcy5pbnNlcnRUZXh0QXRDdXJzb3IodGhpcy5jdXJyZW50LmNvbGxlY3Rpb24udHJpZ2dlcik7XG4gICAgICAgIGVsc2UgdGhpcy5pbnNlcnRBdENhcmV0KGVsZW1lbnQsIHRoaXMuY3VycmVudC5jb2xsZWN0aW9uLnRyaWdnZXIpO1xuXG4gICAgICAgIHRoaXMuc2hvd01lbnVGb3IoZWxlbWVudCk7XG4gICAgfVxuXG4gICAgLy8gVE9ETzogbWFrZSBzdXJlIHRoaXMgd29ya3MgZm9yIGlucHV0cy90ZXh0YXJlYXNcbiAgICBwbGFjZUNhcmV0QXRFbmQoZWwpIHtcbiAgICAgICAgZWwuZm9jdXMoKTtcbiAgICAgICAgaWYgKHR5cGVvZiB3aW5kb3cuZ2V0U2VsZWN0aW9uICE9IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIGRvY3VtZW50LmNyZWF0ZVJhbmdlICE9IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgIHZhciByYW5nZSA9IGRvY3VtZW50LmNyZWF0ZVJhbmdlKCk7XG4gICAgICAgICAgICByYW5nZS5zZWxlY3ROb2RlQ29udGVudHMoZWwpO1xuICAgICAgICAgICAgcmFuZ2UuY29sbGFwc2UoZmFsc2UpO1xuICAgICAgICAgICAgdmFyIHNlbCA9IHdpbmRvdy5nZXRTZWxlY3Rpb24oKTtcbiAgICAgICAgICAgIHNlbC5yZW1vdmVBbGxSYW5nZXMoKTtcbiAgICAgICAgICAgIHNlbC5hZGRSYW5nZShyYW5nZSk7XG4gICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIGRvY3VtZW50LmJvZHkuY3JlYXRlVGV4dFJhbmdlICE9IFwidW5kZWZpbmVkXCIpIHtcbiAgICAgICAgICAgIHZhciB0ZXh0UmFuZ2UgPSBkb2N1bWVudC5ib2R5LmNyZWF0ZVRleHRSYW5nZSgpO1xuICAgICAgICAgICAgdGV4dFJhbmdlLm1vdmVUb0VsZW1lbnRUZXh0KGVsKTtcbiAgICAgICAgICAgIHRleHRSYW5nZS5jb2xsYXBzZShmYWxzZSk7XG4gICAgICAgICAgICB0ZXh0UmFuZ2Uuc2VsZWN0KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBmb3IgY29udGVudGVkaXRhYmxlXG4gICAgaW5zZXJ0VGV4dEF0Q3Vyc29yKHRleHQpIHtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgIHZhciBzZWwsIHJhbmdlLCBodG1sO1xuICAgICAgICBzZWwgPSB3aW5kb3cuZ2V0U2VsZWN0aW9uKCk7XG4gICAgICAgIHJhbmdlID0gc2VsLmdldFJhbmdlQXQoMCk7XG4gICAgICAgIHJhbmdlLmRlbGV0ZUNvbnRlbnRzKCk7XG4gICAgICAgIHZhciB0ZXh0Tm9kZSA9IGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKHRleHQpO1xuICAgICAgICByYW5nZS5pbnNlcnROb2RlKHRleHROb2RlKTtcbiAgICAgICAgcmFuZ2Uuc2VsZWN0Tm9kZUNvbnRlbnRzKHRleHROb2RlKTtcbiAgICAgICAgcmFuZ2UuY29sbGFwc2UoZmFsc2UpO1xuICAgICAgICBzZWwucmVtb3ZlQWxsUmFuZ2VzKCk7XG4gICAgICAgIHNlbC5hZGRSYW5nZShyYW5nZSk7XG4gICAgfVxuXG4gICAgLy8gZm9yIHJlZ3VsYXIgaW5wdXRzXG4gICAgaW5zZXJ0QXRDYXJldCh0ZXh0YXJlYSwgdGV4dCkge1xuICAgICAgICB2YXIgc2Nyb2xsUG9zID0gdGV4dGFyZWEuc2Nyb2xsVG9wO1xuICAgICAgICB2YXIgY2FyZXRQb3MgPSB0ZXh0YXJlYS5zZWxlY3Rpb25TdGFydDtcblxuICAgICAgICB2YXIgZnJvbnQgPSB0ZXh0YXJlYS52YWx1ZS5zdWJzdHJpbmcoMCwgY2FyZXRQb3MpO1xuICAgICAgICB2YXIgYmFjayA9IHRleHRhcmVhLnZhbHVlLnN1YnN0cmluZyh0ZXh0YXJlYS5zZWxlY3Rpb25FbmQsIHRleHRhcmVhLnZhbHVlLmxlbmd0aCk7XG4gICAgICAgIHRleHRhcmVhLnZhbHVlID0gZnJvbnQgKyB0ZXh0ICsgYmFjaztcbiAgICAgICAgY2FyZXRQb3MgPSBjYXJldFBvcyArIHRleHQubGVuZ3RoO1xuICAgICAgICB0ZXh0YXJlYS5zZWxlY3Rpb25TdGFydCA9IGNhcmV0UG9zO1xuICAgICAgICB0ZXh0YXJlYS5zZWxlY3Rpb25FbmQgPSBjYXJldFBvcztcbiAgICAgICAgdGV4dGFyZWEuZm9jdXMoKTtcbiAgICAgICAgdGV4dGFyZWEuc2Nyb2xsVG9wID0gc2Nyb2xsUG9zO1xuICAgIH1cblxuICAgIGhpZGVNZW51KCkge1xuICAgICAgICBpZiAodGhpcy5tZW51KSB7XG4gICAgICAgICAgICB0aGlzLm1lbnUuc3R5bGUuY3NzVGV4dCA9IFwiZGlzcGxheTogbm9uZTtcIjtcbiAgICAgICAgICAgIHRoaXMuaXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMubWVudVNlbGVjdGVkID0gMDtcbiAgICAgICAgICAgIHRoaXMuY3VycmVudCA9IHt9O1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc2VsZWN0SXRlbUF0SW5kZXgoaW5kZXgsIG9yaWdpbmFsRXZlbnQpIHtcbiAgICAgICAgaW5kZXggPSBwYXJzZUludChpbmRleCk7XG4gICAgICAgIGlmICh0eXBlb2YgaW5kZXggIT09IFwibnVtYmVyXCIgfHwgaXNOYU4oaW5kZXgpKSByZXR1cm47XG4gICAgICAgIGxldCBpdGVtID0gdGhpcy5jdXJyZW50LmZpbHRlcmVkSXRlbXNbaW5kZXhdO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgICB0eXBlb2YgdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uaXNWYWxpZFNlbGVjdGlvbiA9PT0gXCJmdW5jdGlvblwiICYmXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnQuY29sbGVjdGlvbi5pc1ZhbGlkU2VsZWN0aW9uKGl0ZW0sIHRoaXMuY3VycmVudC5jb2xsZWN0aW9uLmVkaXRvcikgPT09IGZhbHNlXG4gICAgICAgICkge1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uZWRpdG9yLmVsLmRpc3BhdGNoRXZlbnQodGhpcy5pbnZhbGlkRXZlbnQpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCBjb250ZW50ID0gdGhpcy5jdXJyZW50LmNvbGxlY3Rpb24uc2VsZWN0VGVtcGxhdGUoaXRlbSk7XG4gICAgICAgIGlmIChjb250ZW50ICE9PSBudWxsKSB0aGlzLnJlcGxhY2VUZXh0KGNvbnRlbnQsIG9yaWdpbmFsRXZlbnQsIGl0ZW0pO1xuICAgIH1cblxuICAgIHJlcGxhY2VUZXh0KGNvbnRlbnQsIG9yaWdpbmFsRXZlbnQsIGl0ZW0pIHtcbiAgICAgICAgdGhpcy5yYW5nZS5yZXBsYWNlVHJpZ2dlclRleHQoY29udGVudCwgdHJ1ZSwgdHJ1ZSwgb3JpZ2luYWxFdmVudCwgaXRlbSk7XG4gICAgfVxuXG4gICAgX2FwcGVuZChjb2xsZWN0aW9uLCBuZXdWYWx1ZXMsIHJlcGxhY2UpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBjb2xsZWN0aW9uLnZhbHVlcyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJVbmFibGUgdG8gYXBwZW5kIHRvIHZhbHVlcywgYXMgaXQgaXMgYSBmdW5jdGlvbi5cIik7XG4gICAgICAgIH0gZWxzZSBpZiAoIXJlcGxhY2UpIHtcbiAgICAgICAgICAgIGNvbGxlY3Rpb24udmFsdWVzID0gY29sbGVjdGlvbi52YWx1ZXMuY29uY2F0KG5ld1ZhbHVlcyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb2xsZWN0aW9uLnZhbHVlcyA9IG5ld1ZhbHVlcztcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFwcGVuZChjb2xsZWN0aW9uSW5kZXgsIG5ld1ZhbHVlcywgcmVwbGFjZSkge1xuICAgICAgICBsZXQgaW5kZXggPSBwYXJzZUludChjb2xsZWN0aW9uSW5kZXgpO1xuICAgICAgICBpZiAodHlwZW9mIGluZGV4ICE9PSBcIm51bWJlclwiKSB0aHJvdyBuZXcgRXJyb3IoXCJwbGVhc2UgcHJvdmlkZSBhbiBpbmRleCBmb3IgdGhlIGNvbGxlY3Rpb24gdG8gdXBkYXRlLlwiKTtcblxuICAgICAgICBsZXQgY29sbGVjdGlvbiA9IHRoaXMuY29sbGVjdGlvbltpbmRleF07XG5cbiAgICAgICAgdGhpcy5fYXBwZW5kKGNvbGxlY3Rpb24sIG5ld1ZhbHVlcywgcmVwbGFjZSk7XG4gICAgfVxuXG4gICAgYXBwZW5kQ3VycmVudChuZXdWYWx1ZXMsIHJlcGxhY2UpIHtcbiAgICAgICAgaWYgKHRoaXMuaXNBY3RpdmUpIHtcbiAgICAgICAgICAgIHRoaXMuX2FwcGVuZCh0aGlzLmN1cnJlbnQuY29sbGVjdGlvbiwgbmV3VmFsdWVzLCByZXBsYWNlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIk5vIGFjdGl2ZSBzdGF0ZS4gUGxlYXNlIHVzZSBhcHBlbmQgaW5zdGVhZCBhbmQgcGFzcyBhbiBpbmRleC5cIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBkZXRhY2goZWwpIHtcbiAgICAgICAgaWYgKCFlbCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiW1RyaWJ1dGVdIE11c3QgcGFzcyBpbiBhIERPTSBub2RlIG9yIE5vZGVMaXN0LlwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoZWNrIGlmIGl0IGlzIGEgalF1ZXJ5IGNvbGxlY3Rpb25cbiAgICAgICAgaWYgKHR5cGVvZiBqUXVlcnkgIT09IFwidW5kZWZpbmVkXCIgJiYgZWwgaW5zdGFuY2VvZiB3aW5kb3cualF1ZXJ5KSB7XG4gICAgICAgICAgICBlbCA9IGVsLmdldCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSXMgZWwgYW4gQXJyYXkvQXJyYXktbGlrZSBvYmplY3Q/XG4gICAgICAgIGlmIChlbC5jb25zdHJ1Y3RvciA9PT0gTm9kZUxpc3QgfHwgZWwuY29uc3RydWN0b3IgPT09IEhUTUxDb2xsZWN0aW9uIHx8IGVsLmNvbnN0cnVjdG9yID09PSBBcnJheSkge1xuICAgICAgICAgICAgbGV0IGxlbmd0aCA9IGVsLmxlbmd0aDtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgICAgICB0aGlzLl9kZXRhY2goZWxbaV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5fZGV0YWNoKGVsKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIF9kZXRhY2goZWwpIHtcbiAgICAgICAgdGhpcy5ldmVudHMudW5iaW5kKGVsKTtcbiAgICAgICAgaWYgKGVsLnRyaWJ1dGVNZW51KSB7XG4gICAgICAgICAgICB0aGlzLm1lbnVFdmVudHMudW5iaW5kKGVsLnRyaWJ1dGVNZW51KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zY3JvbGxDb250YWluZXIpIHtcbiAgICAgICAgICAgIHRoaXMuc2Nyb2xsQ29udGFpbmVyLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJzY3JvbGxcIiwgdGhpcy5zY3JvbGxFdmVudCk7XG4gICAgICAgIH1cblxuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgIGVsLnJlbW92ZUF0dHJpYnV0ZShcImRhdGEtdHJpYnV0ZVwiKTtcbiAgICAgICAgICAgIHRoaXMuaXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGlmIChlbC50cmlidXRlTWVudSkge1xuICAgICAgICAgICAgICAgIGVsLnRyaWJ1dGVNZW51LnJlbW92ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IFRyaWJ1dGU7XG4iLCJjbGFzcyBUcmlidXRlRXZlbnRzIHtcbiAgICBjb25zdHJ1Y3Rvcih0cmlidXRlKSB7XG4gICAgICAgIHRoaXMudHJpYnV0ZSA9IHRyaWJ1dGU7XG4gICAgICAgIHRoaXMudHJpYnV0ZS5ldmVudHMgPSB0aGlzO1xuICAgIH1cblxuICAgIHN0YXRpYyBrZXlzKCkge1xuICAgICAgICByZXR1cm4gW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIGtleTogOSxcbiAgICAgICAgICAgICAgICB2YWx1ZTogXCJUQUJcIixcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAga2V5OiA4LFxuICAgICAgICAgICAgICAgIHZhbHVlOiBcIkRFTEVURVwiLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBrZXk6IDEzLFxuICAgICAgICAgICAgICAgIHZhbHVlOiBcIkVOVEVSXCIsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIGtleTogMjcsXG4gICAgICAgICAgICAgICAgdmFsdWU6IFwiRVNDQVBFXCIsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIGtleTogMzIsXG4gICAgICAgICAgICAgICAgdmFsdWU6IFwiU1BBQ0VcIixcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAga2V5OiAzOCxcbiAgICAgICAgICAgICAgICB2YWx1ZTogXCJVUFwiLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBrZXk6IDQwLFxuICAgICAgICAgICAgICAgIHZhbHVlOiBcIkRPV05cIixcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAga2V5OiAxODgsXG4gICAgICAgICAgICAgICAgdmFsdWU6IFwiQ09NTUFcIixcbiAgICAgICAgICAgIH0sXG4gICAgICAgIF07XG4gICAgfVxuXG4gICAgc3RhdGljIHJlbW92ZShlbGVtKSB7XG4gICAgICAgIGlmIChlbGVtICYmIGVsZW0ucmVtb3ZlKSB7XG4gICAgICAgICAgICBlbGVtLnJlbW92ZSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChlbGVtICYmICFlbGVtLnJlbW92ZSkge1xuICAgICAgICAgICAgZWxlbS5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKGVsZW0pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgYmluZChlbGVtZW50LCBlZGl0b3IpIHtcbiAgICAgICAgZWxlbWVudC5ib3VuZEtleWRvd24gPSB0aGlzLmtleWRvd24uYmluZChlbGVtZW50LCB0aGlzLCBlZGl0b3IpO1xuICAgICAgICBlbGVtZW50LmJvdW5kS2V5dXAgPSB0aGlzLmtleXVwLmJpbmQoZWxlbWVudCwgdGhpcywgZWRpdG9yKTtcbiAgICAgICAgZWxlbWVudC5ib3VuZElucHV0ID0gdGhpcy5pbnB1dC5iaW5kKGVsZW1lbnQsIHRoaXMsIGVkaXRvcik7XG5cbiAgICAgICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCBlbGVtZW50LmJvdW5kS2V5ZG93biwgZmFsc2UpO1xuICAgICAgICBlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXl1cFwiLCBlbGVtZW50LmJvdW5kS2V5dXAsIGZhbHNlKTtcbiAgICAgICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgZWxlbWVudC5ib3VuZElucHV0LCBmYWxzZSk7XG4gICAgfVxuXG4gICAgdW5iaW5kKGVsZW1lbnQpIHtcbiAgICAgICAgZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCBlbGVtZW50LmJvdW5kS2V5ZG93biwgZmFsc2UpO1xuICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJrZXl1cFwiLCBlbGVtZW50LmJvdW5kS2V5dXAsIGZhbHNlKTtcbiAgICAgICAgZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgZWxlbWVudC5ib3VuZElucHV0LCBmYWxzZSk7XG5cbiAgICAgICAgZGVsZXRlIGVsZW1lbnQuYm91bmRLZXlkb3duO1xuICAgICAgICBkZWxldGUgZWxlbWVudC5ib3VuZEtleXVwO1xuICAgICAgICBkZWxldGUgZWxlbWVudC5ib3VuZElucHV0O1xuICAgIH1cblxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZVxuICAgIHNjcm9sbChpbnN0YW5jZSwgZSkge1xuICAgICAgICBpbnN0YW5jZS5pc0FjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBpbnN0YW5jZS5oaWRlTWVudSgpO1xuICAgIH1cblxuICAgIGtleWRvd24oaW5zdGFuY2UsIGVkaXRvciwgZXZlbnQpIHtcbiAgICAgICAgaWYgKGluc3RhbmNlLnRyaWJ1dGUuaXNBY3RpdmUgJiYgWzE2LCAxNywgMTgsIDIwXS5pbmNsdWRlcyhldmVudC5rZXlDb2RlKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChpbnN0YW5jZS5zaG91bGREZWFjdGl2YXRlKGV2ZW50KSkge1xuICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5pc0FjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5oaWRlTWVudSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IGVsZW1lbnQgPSB0aGlzO1xuICAgICAgICBpbnN0YW5jZS5jb21tYW5kRXZlbnQgPSBmYWxzZTtcblxuICAgICAgICBUcmlidXRlRXZlbnRzLmtleXMoKS5mb3JFYWNoKG8gPT4ge1xuICAgICAgICAgICAgaWYgKG8ua2V5ID09PSBldmVudC5rZXlDb2RlKSB7XG4gICAgICAgICAgICAgICAgaW5zdGFuY2UuY29tbWFuZEV2ZW50ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICBpbnN0YW5jZS5jYWxsYmFja3MoKVtvLnZhbHVlLnRvTG93ZXJDYXNlKCldKGV2ZW50LCBlbGVtZW50LCBlZGl0b3IpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBpbnB1dChpbnN0YW5jZSwgZXZlbnQsIGVkaXRvcikge1xuICAgICAgICBpbnN0YW5jZS5pbnB1dEV2ZW50ID0gdHJ1ZTtcbiAgICAgICAgaW5zdGFuY2Uua2V5dXAuY2FsbCh0aGlzLCBpbnN0YW5jZSwgZXZlbnQsIGVkaXRvcik7XG4gICAgfVxuXG4gICAgY2xpY2soaW5zdGFuY2UsIGV2ZW50KSB7XG4gICAgICAgIGxldCB0cmlidXRlID0gaW5zdGFuY2UudHJpYnV0ZTtcbiAgICAgICAgaWYgKHRyaWJ1dGUubWVudSAmJiB0cmlidXRlLm1lbnUuY29udGFpbnMoZXZlbnQudGFyZ2V0KSkge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgaWYgKGV2ZW50LnRhcmdldC5nZXRBdHRyaWJ1dGUoXCJjbGFzc1wiKSA9PT0gXCJoZWFkZXJcIiB8fCBldmVudC50YXJnZXQudGFnTmFtZSA9PT0gXCJVTFwiKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGV0IGxpID0gZXZlbnQudGFyZ2V0O1xuICAgICAgICAgICAgd2hpbGUgKGxpLm5vZGVOYW1lLnRvTG93ZXJDYXNlKCkgIT09IFwibGlcIikge1xuICAgICAgICAgICAgICAgIGxpID0gbGkucGFyZW50Tm9kZTtcbiAgICAgICAgICAgICAgICBpZiAoIWxpIHx8IGxpID09PSB0cmlidXRlLm1lbnUpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiY2Fubm90IGZpbmQgdGhlIDxsaT4gY29udGFpbmVyIGZvciB0aGUgY2xpY2tcIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdHJpYnV0ZS5zZWxlY3RJdGVtQXRJbmRleChsaS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWluZGV4XCIpLCBldmVudCk7XG4gICAgICAgICAgICB0cmlidXRlLmhpZGVNZW51KCk7XG5cbiAgICAgICAgICAgIC8vIFRPRE86IHNob3VsZCBmaXJlIHdpdGggZXh0ZXJuYWxUcmlnZ2VyIGFuZCB0YXJnZXQgaXMgb3V0c2lkZSBvZiBtZW51XG4gICAgICAgIH0gZWxzZSBpZiAodHJpYnV0ZS5jdXJyZW50LmVsZW1lbnQgJiYgIXRyaWJ1dGUuY3VycmVudC5leHRlcm5hbFRyaWdnZXIpIHtcbiAgICAgICAgICAgIHRyaWJ1dGUuY3VycmVudC5leHRlcm5hbFRyaWdnZXIgPSBmYWxzZTtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4gdHJpYnV0ZS5oaWRlTWVudSgpKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGtleXVwKGluc3RhbmNlLCBlZGl0b3IsIGV2ZW50KSB7XG4gICAgICAgIGlmIChpbnN0YW5jZS50cmlidXRlLmlzQWN0aXZlICYmIFsxNiwgMTcsIDE4LCAyMF0uaW5jbHVkZXMoZXZlbnQua2V5Q29kZSkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChpbnN0YW5jZS5pbnB1dEV2ZW50KSB7XG4gICAgICAgICAgICBpbnN0YW5jZS5pbnB1dEV2ZW50ID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaW5zdGFuY2UudXBkYXRlU2VsZWN0aW9uKHRoaXMpO1xuICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gMjcpIHJldHVybjtcblxuICAgICAgICBpZiAoZWRpdG9yICYmIGVkaXRvci5jaGFyQ291bnRlciAmJiBlZGl0b3IuY2hhckNvdW50ZXIuY291bnQoKSA9PT0gMCkge1xuICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5pc0FjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5oaWRlTWVudSgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFpbnN0YW5jZS50cmlidXRlLmFsbG93U3BhY2VzICYmIGluc3RhbmNlLnRyaWJ1dGUuaGFzVHJhaWxpbmdTcGFjZSkge1xuICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5oYXNUcmFpbGluZ1NwYWNlID0gZmFsc2U7XG4gICAgICAgICAgICBpbnN0YW5jZS5jb21tYW5kRXZlbnQgPSB0cnVlO1xuICAgICAgICAgICAgaW5zdGFuY2UuY2FsbGJhY2tzKClbXCJzcGFjZVwiXShldmVudCwgdGhpcyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWluc3RhbmNlLnRyaWJ1dGUuaXNBY3RpdmUpIHtcbiAgICAgICAgICAgIGlmIChpbnN0YW5jZS50cmlidXRlLmF1dG9jb21wbGV0ZU1vZGUpIHtcbiAgICAgICAgICAgICAgICBpbnN0YW5jZS5jYWxsYmFja3MoKS50cmlnZ2VyQ2hhcihldmVudCwgdGhpcywgXCJcIik7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGxldCBrZXlDb2RlID0gaW5zdGFuY2UuZ2V0S2V5Q29kZShpbnN0YW5jZSwgdGhpcywgZXZlbnQpO1xuXG4gICAgICAgICAgICAgICAgaWYgKGlzTmFOKGtleUNvZGUpIHx8ICFrZXlDb2RlKSByZXR1cm47XG5cbiAgICAgICAgICAgICAgICBsZXQgdHJpZ2dlciA9IGluc3RhbmNlLnRyaWJ1dGUudHJpZ2dlcnMoKS5maW5kKHRyaWdnZXIgPT4ge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJpZ2dlci5jaGFyQ29kZUF0KDApID09PSBrZXlDb2RlO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiB0cmlnZ2VyICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICAgICAgICAgIGluc3RhbmNlLmNhbGxiYWNrcygpLnRyaWdnZXJDaGFyKGV2ZW50LCB0aGlzLCB0cmlnZ2VyLCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXG4gICAgICAgICAgICAoKGluc3RhbmNlLnRyaWJ1dGUuY3VycmVudC50cmlnZ2VyIHx8IGluc3RhbmNlLnRyaWJ1dGUuYXV0b2NvbXBsZXRlTW9kZSkgJiZcbiAgICAgICAgICAgICAgICBpbnN0YW5jZS5jb21tYW5kRXZlbnQgPT09IGZhbHNlKSB8fFxuICAgICAgICAgICAgKGluc3RhbmNlLnRyaWJ1dGUuaXNBY3RpdmUgJiYgWzgsIDQ2XS5pbmNsdWRlcyhldmVudC5rZXlDb2RlKSlcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gODEpIHtcbiAgICAgICAgICAgICAgICBjb25zdCB0ZXh0ID0gaW5zdGFuY2UudHJpYnV0ZS5yYW5nZS5nZXRUZXh0UHJlY2VkaW5nQ3VycmVudFNlbGVjdGlvbigpO1xuICAgICAgICAgICAgICAgIGlmICh0ZXh0Lmxlbmd0aCA+IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5oaWRlTWVudSgpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgaW5zdGFuY2UudHJpYnV0ZS5zaG93TWVudUZvcih0aGlzLCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGluc3RhbmNlLnRyaWJ1dGUuc2hvd01lbnVGb3IodGhpcywgdHJ1ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzaG91bGREZWFjdGl2YXRlKGV2ZW50KSB7XG4gICAgICAgIGlmICghdGhpcy50cmlidXRlLmlzQWN0aXZlKSByZXR1cm4gZmFsc2U7XG5cbiAgICAgICAgaWYgKHRoaXMudHJpYnV0ZS5jdXJyZW50Lm1lbnRpb25UZXh0Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgbGV0IGV2ZW50S2V5UHJlc3NlZCA9IGZhbHNlO1xuICAgICAgICAgICAgVHJpYnV0ZUV2ZW50cy5rZXlzKCkuZm9yRWFjaChvID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gby5rZXkpIGV2ZW50S2V5UHJlc3NlZCA9IHRydWU7XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgcmV0dXJuICFldmVudEtleVByZXNzZWQ7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZVxuICAgIGdldEtleUNvZGUoaW5zdGFuY2UsIGVsLCBldmVudCkge1xuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmVcbiAgICAgICAgbGV0IGNoYXI7XG4gICAgICAgIGxldCB0cmlidXRlID0gaW5zdGFuY2UudHJpYnV0ZTtcbiAgICAgICAgbGV0IGluZm8gPSB0cmlidXRlLnJhbmdlLmdldFRyaWdnZXJJbmZvKFxuICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICB0cmlidXRlLmhhc1RyYWlsaW5nU3BhY2UsXG4gICAgICAgICAgICB0cnVlLFxuICAgICAgICAgICAgdHJpYnV0ZS5hbGxvd1NwYWNlcyxcbiAgICAgICAgICAgIHRyaWJ1dGUuYXV0b2NvbXBsZXRlTW9kZSxcbiAgICAgICAgKTtcblxuICAgICAgICBpZiAoaW5mbykge1xuICAgICAgICAgICAgcmV0dXJuIGluZm8ubWVudGlvblRyaWdnZXJDaGFyLmNoYXJDb2RlQXQoMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGVTZWxlY3Rpb24oZWwpIHtcbiAgICAgICAgdGhpcy50cmlidXRlLmN1cnJlbnQuZWxlbWVudCA9IGVsO1xuICAgICAgICBsZXQgaW5mbyA9IHRoaXMudHJpYnV0ZS5yYW5nZS5nZXRUcmlnZ2VySW5mbyhcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgdGhpcy50cmlidXRlLmhhc1RyYWlsaW5nU3BhY2UsXG4gICAgICAgICAgICB0cnVlLFxuICAgICAgICAgICAgdGhpcy50cmlidXRlLmFsbG93U3BhY2VzLFxuICAgICAgICAgICAgdGhpcy50cmlidXRlLmF1dG9jb21wbGV0ZU1vZGUsXG4gICAgICAgICk7XG5cbiAgICAgICAgaWYgKGluZm8pIHtcbiAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5jdXJyZW50LnNlbGVjdGVkUGF0aCA9IGluZm8ubWVudGlvblNlbGVjdGVkUGF0aDtcbiAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5jdXJyZW50Lm1lbnRpb25UZXh0ID0gaW5mby5tZW50aW9uVGV4dDtcbiAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5jdXJyZW50LnNlbGVjdGVkT2Zmc2V0ID0gaW5mby5tZW50aW9uU2VsZWN0ZWRPZmZzZXQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjYWxsYmFja3MoKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICB0cmlnZ2VyQ2hhcjogKGUsIGVsLCB0cmlnZ2VyLCBzaG93TWVudSA9IGZhbHNlKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgdGV4dCA9IHRoaXMudHJpYnV0ZS5yYW5nZS5nZXRUZXh0UHJlY2VkaW5nQ3VycmVudFNlbGVjdGlvbigpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHdvcmRzID0gdGV4dC5zcGxpdCgvXFxzLyk7XG4gICAgICAgICAgICAgICAgY29uc3QgbGFzdFdvcmQgPSB3b3Jkc1t3b3Jkcy5sZW5ndGggLSAxXTtcbiAgICAgICAgICAgICAgICBpZiAobGFzdFdvcmQuc3BsaXQoXCJAXCIpLmxlbmd0aCAtIDEgPiAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKGxhc3RXb3JkLnRyaW0oKVswXSAhPT0gXCJAXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBsZXQgdHJpYnV0ZSA9IHRoaXMudHJpYnV0ZTtcbiAgICAgICAgICAgICAgICB0cmlidXRlLmN1cnJlbnQudHJpZ2dlciA9IHRyaWdnZXI7XG5cbiAgICAgICAgICAgICAgICBsZXQgY29sbGVjdGlvbkl0ZW0gPSB0cmlidXRlLmNvbGxlY3Rpb24uZmluZChpdGVtID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGl0ZW0udHJpZ2dlciA9PT0gdHJpZ2dlcjtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIHRyaWJ1dGUuY3VycmVudC5jb2xsZWN0aW9uID0gY29sbGVjdGlvbkl0ZW07XG4gICAgICAgICAgICAgICAgaWYgKHRyaWJ1dGUuaW5wdXRFdmVudCB8fCBzaG93TWVudSkgdHJpYnV0ZS5zaG93TWVudUZvcihlbCwgdHJ1ZSk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICBlbnRlcjogKGUsIGVsKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gY2hvb3NlIHNlbGVjdGlvblxuICAgICAgICAgICAgICAgIGlmICh0aGlzLnRyaWJ1dGUuaXNBY3RpdmUgJiYgdGhpcy50cmlidXRlLmN1cnJlbnQuZmlsdGVyZWRJdGVtcykge1xuICAgICAgICAgICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLnNlbGVjdEl0ZW1BdEluZGV4KHRoaXMudHJpYnV0ZS5tZW51U2VsZWN0ZWQsIGUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLmhpZGVNZW51KCk7XG4gICAgICAgICAgICAgICAgICAgIH0sIDApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBjb21tYTogKGUsIGVsKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMudHJpYnV0ZS5pc0FjdGl2ZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy50cmlidXRlLnNlbGVjdFdpdGhDb21tYSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jYWxsYmFja3MoKS5lbnRlcihlLCBlbCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICBlc2NhcGU6IChlLCBlbCkgPT4ge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLnRyaWJ1dGUuaXNBY3RpdmUpIHtcbiAgICAgICAgICAgICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUuaXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLmhpZGVNZW51KCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHRhYjogKGUsIGVsKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gY2hvb3NlIGZpcnN0IG1hdGNoXG4gICAgICAgICAgICAgICAgdGhpcy5jYWxsYmFja3MoKS5lbnRlcihlLCBlbCk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICBzcGFjZTogKGUsIGVsLCBlZGl0b3IpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy50cmlidXRlLmlzQWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0aGlzLnRyaWJ1dGUuc3BhY2VTZWxlY3RzTWF0Y2gpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY2FsbGJhY2tzKCkuZW50ZXIoZSwgZWwpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKCF0aGlzLnRyaWJ1dGUuYWxsb3dTcGFjZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUuaGlkZU1lbnUoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUuaXNBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIDApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNvbnN0IHRleHQgPSB0aGlzLnRyaWJ1dGUucmFuZ2UuZ2V0VGV4dFByZWNlZGluZ0N1cnJlbnRTZWxlY3Rpb24oKS50cmltKCk7XG4gICAgICAgICAgICAgICAgaWYgKHRleHQubGFzdEluZGV4T2YodGhpcy50cmlidXRlLmN1cnJlbnQudHJpZ2dlcikgPT09IHRleHQubGVuZ3RoIC0gMSkge1xuICAgICAgICAgICAgICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5oaWRlTWVudSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLmlzQWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgIH0sIDApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmVcbiAgICAgICAgICAgIHVwOiAoZSwgZWwpID0+IHtcbiAgICAgICAgICAgICAgICAvLyBuYXZpZ2F0ZSB1cCB1bFxuICAgICAgICAgICAgICAgIGlmICh0aGlzLnRyaWJ1dGUuaXNBY3RpdmUgJiYgdGhpcy50cmlidXRlLmN1cnJlbnQuZmlsdGVyZWRJdGVtcykge1xuICAgICAgICAgICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICAgICAgICAgIGxldCBjb3VudCA9IHRoaXMudHJpYnV0ZS5jdXJyZW50LmZpbHRlcmVkSXRlbXMubGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICAgICAgc2VsZWN0ZWQgPSB0aGlzLnRyaWJ1dGUubWVudVNlbGVjdGVkO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmIChjb3VudCA+IHNlbGVjdGVkICYmIHNlbGVjdGVkID4gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLm1lbnVTZWxlY3RlZC0tO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zZXRBY3RpdmVMaSgpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHNlbGVjdGVkID09PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudVNlbGVjdGVkID0gY291bnQgLSAxO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zZXRBY3RpdmVMaSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLm1lbnUucXVlcnlTZWxlY3RvcihcInVsXCIpLnNjcm9sbFRvcCA9IHRoaXMudHJpYnV0ZS5tZW51LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ1bFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgKS5vZmZzZXRIZWlnaHQ7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICBkb3duOiAoZSwgZWwpID0+IHtcbiAgICAgICAgICAgICAgICAvLyBuYXZpZ2F0ZSBkb3duIHVsXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMudHJpYnV0ZS5pc0FjdGl2ZSAmJiB0aGlzLnRyaWJ1dGUuY3VycmVudC5maWx0ZXJlZEl0ZW1zKSB7XG4gICAgICAgICAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICAgICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGNvdW50ID0gdGhpcy50cmlidXRlLmN1cnJlbnQuZmlsdGVyZWRJdGVtcy5sZW5ndGggLSAxLFxuICAgICAgICAgICAgICAgICAgICAgICAgc2VsZWN0ZWQgPSB0aGlzLnRyaWJ1dGUubWVudVNlbGVjdGVkO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmIChjb3VudCA+IHNlbGVjdGVkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudVNlbGVjdGVkKys7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnNldEFjdGl2ZUxpKCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoY291bnQgPT09IHNlbGVjdGVkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudVNlbGVjdGVkID0gMDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2V0QWN0aXZlTGkoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5tZW51LnF1ZXJ5U2VsZWN0b3IoXCJ1bFwiKS5zY3JvbGxUb3AgPSAwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGRlbGV0ZTogKGUsIGVsKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMudHJpYnV0ZS5pc0FjdGl2ZSAmJiB0aGlzLnRyaWJ1dGUuY3VycmVudC5tZW50aW9uVGV4dC5sZW5ndGggPCAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5oaWRlTWVudSgpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy50cmlidXRlLmlzQWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5zaG93TWVudUZvcihlbCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmICghdGhpcy50cmlidXRlLmlzQWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHRleHQgPSB0aGlzLnRyaWJ1dGUucmFuZ2UuZ2V0VGV4dFByZWNlZGluZ0N1cnJlbnRTZWxlY3Rpb24oKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgd29yZHMgPSB0ZXh0LnNwbGl0KFwiIFwiKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHdvcmRzW3dvcmRzLmxlbmd0aCAtIDFdLnNwbGl0KFwiQFwiKS5sZW5ndGggLSAxID4gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGlmICh3b3Jkc1t3b3Jkcy5sZW5ndGggLSAxXS50cmltKClbMF0gIT09IFwiQFwiKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLmlucHV0RXZlbnQgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmNhbGxiYWNrcygpLnRyaWdnZXJDaGFyKGUsIGVsLCB0aGlzLnRyaWJ1dGUuY3VycmVudC50cmlnZ2VyIHx8IFwiQFwiLCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgIH1cblxuICAgIHNldEFjdGl2ZUxpKGluZGV4KSB7XG4gICAgICAgIGxldCBsaXMgPSB0aGlzLnRyaWJ1dGUubWVudS5xdWVyeVNlbGVjdG9yQWxsKFwibGlcIiksXG4gICAgICAgICAgICBsZW5ndGggPSBsaXMubGVuZ3RoID4+PiAwO1xuXG4gICAgICAgIGlmIChpbmRleCkgdGhpcy50cmlidXRlLm1lbnVTZWxlY3RlZCA9IHBhcnNlSW50KGluZGV4KTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgbGkgPSBsaXNbaV07XG4gICAgICAgICAgICBpZiAoaSA9PT0gdGhpcy50cmlidXRlLm1lbnVTZWxlY3RlZCkge1xuICAgICAgICAgICAgICAgIGxpLmNsYXNzTGlzdC5hZGQodGhpcy50cmlidXRlLmN1cnJlbnQuY29sbGVjdGlvbi5zZWxlY3RDbGFzcyk7XG5cbiAgICAgICAgICAgICAgICBsZXQgbGlDbGllbnRSZWN0ID0gbGkuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICAgICAgbGV0IG1lbnVDbGllbnRSZWN0ID0gdGhpcy50cmlidXRlLm1lbnUucXVlcnlTZWxlY3RvcihcInVsXCIpLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuXG4gICAgICAgICAgICAgICAgaWYgKGxpQ2xpZW50UmVjdC5ib3R0b20gPiBtZW51Q2xpZW50UmVjdC5ib3R0b20pIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHNjcm9sbERpc3RhbmNlID0gbGlDbGllbnRSZWN0LmJvdHRvbSAtIG1lbnVDbGllbnRSZWN0LmJvdHRvbTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLm1lbnUucXVlcnlTZWxlY3RvcihcInVsXCIpLnNjcm9sbFRvcCArPSBzY3JvbGxEaXN0YW5jZTtcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGxpQ2xpZW50UmVjdC50b3AgPCBtZW51Q2xpZW50UmVjdC50b3ApIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHNjcm9sbERpc3RhbmNlID0gbWVudUNsaWVudFJlY3QudG9wIC0gbGlDbGllbnRSZWN0LnRvcDtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLm1lbnUucXVlcnlTZWxlY3RvcihcInVsXCIpLnNjcm9sbFRvcCAtPSBzY3JvbGxEaXN0YW5jZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGxpLmNsYXNzTGlzdC5yZW1vdmUodGhpcy50cmlidXRlLmN1cnJlbnQuY29sbGVjdGlvbi5zZWxlY3RDbGFzcyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnZXRGdWxsSGVpZ2h0KGVsZW0sIGluY2x1ZGVNYXJnaW4pIHtcbiAgICAgICAgbGV0IGhlaWdodCA9IGVsZW0uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuaGVpZ2h0O1xuXG4gICAgICAgIGlmIChpbmNsdWRlTWFyZ2luKSB7XG4gICAgICAgICAgICBsZXQgc3R5bGUgPSBlbGVtLmN1cnJlbnRTdHlsZSB8fCB3aW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZShlbGVtKTtcbiAgICAgICAgICAgIHJldHVybiBoZWlnaHQgKyBwYXJzZUZsb2F0KHN0eWxlLm1hcmdpblRvcCkgKyBwYXJzZUZsb2F0KHN0eWxlLm1hcmdpbkJvdHRvbSk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaGVpZ2h0O1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgVHJpYnV0ZUV2ZW50cztcbiIsImNsYXNzIFRyaWJ1dGVNZW51RXZlbnRzIHtcbiAgICBjb25zdHJ1Y3Rvcih0cmlidXRlKSB7XG4gICAgICAgIHRoaXMudHJpYnV0ZSA9IHRyaWJ1dGU7XG4gICAgICAgIHRoaXMudHJpYnV0ZS5tZW51RXZlbnRzID0gdGhpcztcbiAgICAgICAgdGhpcy5tZW51ID0gdGhpcy50cmlidXRlLm1lbnU7XG4gICAgfVxuXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgYmluZChtZW51KSB7XG4gICAgICAgIHRoaXMubWVudUNsaWNrRXZlbnQgPSB0aGlzLnRyaWJ1dGUuZXZlbnRzLmNsaWNrLmJpbmQobnVsbCwgdGhpcyk7XG4gICAgICAgIHRoaXMubWVudUNvbnRhaW5lclNjcm9sbEV2ZW50ID0gdGhpcy5kZWJvdW5jZShcbiAgICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy50cmlidXRlLmlzQWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5zaG93TWVudUZvcih0aGlzLnRyaWJ1dGUuY3VycmVudC5lbGVtZW50LCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIDMwMCxcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICApO1xuICAgICAgICB0aGlzLndpbmRvd1Jlc2l6ZUV2ZW50ID0gdGhpcy5kZWJvdW5jZShcbiAgICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy50cmlidXRlLmlzQWN0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5yYW5nZS5wb3NpdGlvbk1lbnVBdENhcmV0KHRydWUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAzMDAsXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcblxuICAgICAgICAvLyBmaXhlcyBJRTExIGlzc3VlcyB3aXRoIG1vdXNlZG93blxuICAgICAgICB0aGlzLnRyaWJ1dGUucmFuZ2UuZ2V0RG9jdW1lbnQoKS5hZGRFdmVudExpc3RlbmVyKFwiTVNQb2ludGVyRG93blwiLCB0aGlzLm1lbnVDbGlja0V2ZW50LCBmYWxzZSk7XG4gICAgICAgIHRoaXMudHJpYnV0ZS5yYW5nZS5nZXREb2N1bWVudCgpLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWRvd25cIiwgdGhpcy5tZW51Q2xpY2tFdmVudCwgZmFsc2UpO1xuICAgICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInJlc2l6ZVwiLCB0aGlzLndpbmRvd1Jlc2l6ZUV2ZW50KTtcblxuICAgICAgICBpZiAodGhpcy5tZW51Q29udGFpbmVyKSB7XG4gICAgICAgICAgICB0aGlzLm1lbnVDb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcihcInNjcm9sbFwiLCB0aGlzLm1lbnVDb250YWluZXJTY3JvbGxFdmVudCwgZmFsc2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJzY3JvbGxcIiwgdGhpcy5tZW51Q29udGFpbmVyU2Nyb2xsRXZlbnQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgdW5iaW5kKG1lbnUpIHtcbiAgICAgICAgdGhpcy50cmlidXRlLnJhbmdlLmdldERvY3VtZW50KCkucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIm1vdXNlZG93blwiLCB0aGlzLm1lbnVDbGlja0V2ZW50LCBmYWxzZSk7XG4gICAgICAgIHRoaXMudHJpYnV0ZS5yYW5nZS5nZXREb2N1bWVudCgpLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJNU1BvaW50ZXJEb3duXCIsIHRoaXMubWVudUNsaWNrRXZlbnQsIGZhbHNlKTtcbiAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgdGhpcy53aW5kb3dSZXNpemVFdmVudCk7XG5cbiAgICAgICAgaWYgKHRoaXMubWVudUNvbnRhaW5lcikge1xuICAgICAgICAgICAgdGhpcy5tZW51Q29udGFpbmVyLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJzY3JvbGxcIiwgdGhpcy5tZW51Q29udGFpbmVyU2Nyb2xsRXZlbnQsIGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKFwic2Nyb2xsXCIsIHRoaXMubWVudUNvbnRhaW5lclNjcm9sbEV2ZW50KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGRlYm91bmNlKGZ1bmMsIHdhaXQsIGltbWVkaWF0ZSkge1xuICAgICAgICB2YXIgdGltZW91dDtcbiAgICAgICAgcmV0dXJuICgpID0+IHtcbiAgICAgICAgICAgIHZhciBjb250ZXh0ID0gdGhpcyxcbiAgICAgICAgICAgICAgICBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgICAgICAgdmFyIGxhdGVyID0gKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRpbWVvdXQgPSBudWxsO1xuICAgICAgICAgICAgICAgIGlmICghaW1tZWRpYXRlKSBmdW5jLmFwcGx5KGNvbnRleHQsIGFyZ3MpO1xuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIHZhciBjYWxsTm93ID0gaW1tZWRpYXRlICYmICF0aW1lb3V0O1xuICAgICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVvdXQpO1xuICAgICAgICAgICAgdGltZW91dCA9IHNldFRpbWVvdXQobGF0ZXIsIHdhaXQpO1xuICAgICAgICAgICAgaWYgKGNhbGxOb3cpIGZ1bmMuYXBwbHkoY29udGV4dCwgYXJncyk7XG4gICAgICAgIH07XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBUcmlidXRlTWVudUV2ZW50cztcbiIsIi8vIFRoYW5rcyB0byBodHRwczovL2dpdGh1Yi5jb20vamVmZi1jb2xsaW5zL21lbnQuaW9cbmNsYXNzIFRyaWJ1dGVSYW5nZSB7XG4gICAgY29uc3RydWN0b3IodHJpYnV0ZSkge1xuICAgICAgICB0aGlzLnRyaWJ1dGUgPSB0cmlidXRlO1xuICAgICAgICB0aGlzLnRyaWJ1dGUucmFuZ2UgPSB0aGlzO1xuICAgIH1cblxuICAgIGdldERvY3VtZW50KCkge1xuICAgICAgICBsZXQgaWZyYW1lO1xuICAgICAgICBpZiAodGhpcy50cmlidXRlLmN1cnJlbnQuY29sbGVjdGlvbikge1xuICAgICAgICAgICAgaWZyYW1lID0gdGhpcy50cmlidXRlLmN1cnJlbnQuY29sbGVjdGlvbi5pZnJhbWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWlmcmFtZSkge1xuICAgICAgICAgICAgcmV0dXJuIGRvY3VtZW50O1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGlmcmFtZS5jb250ZW50V2luZG93LmRvY3VtZW50O1xuICAgIH1cblxuICAgIHBvc2l0aW9uTWVudUF0Q2FyZXQoc2Nyb2xsVG8pIHtcbiAgICAgICAgbGV0IGNvbnRleHQgPSB0aGlzLnRyaWJ1dGUuY3VycmVudCxcbiAgICAgICAgICAgIGNvb3JkaW5hdGVzO1xuXG4gICAgICAgIGxldCBpbmZvID0gdGhpcy5nZXRUcmlnZ2VySW5mbyhcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgdGhpcy50cmlidXRlLmhhc1RyYWlsaW5nU3BhY2UsXG4gICAgICAgICAgICB0cnVlLFxuICAgICAgICAgICAgdGhpcy50cmlidXRlLmFsbG93U3BhY2VzLFxuICAgICAgICAgICAgdGhpcy50cmlidXRlLmF1dG9jb21wbGV0ZU1vZGUsXG4gICAgICAgICk7XG5cbiAgICAgICAgaWYgKHR5cGVvZiBpbmZvICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgICAgICBpZiAoIXRoaXMudHJpYnV0ZS5wb3NpdGlvbk1lbnUpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudS5zdHlsZS5jc3NUZXh0ID0gYGRpc3BsYXk6IGJsb2NrO2A7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoIXRoaXMuaXNDb250ZW50RWRpdGFibGUoY29udGV4dC5lbGVtZW50KSkge1xuICAgICAgICAgICAgICAgIGNvb3JkaW5hdGVzID0gdGhpcy5nZXRUZXh0QXJlYU9ySW5wdXRVbmRlcmxpbmVQb3NpdGlvbihcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlidXRlLmN1cnJlbnQuZWxlbWVudCxcbiAgICAgICAgICAgICAgICAgICAgaW5mby5tZW50aW9uUG9zaXRpb24sXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY29vcmRpbmF0ZXMgPSB0aGlzLmdldENvbnRlbnRFZGl0YWJsZUNhcmV0UG9zaXRpb24oaW5mby5tZW50aW9uUG9zaXRpb24pO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudS5zdHlsZS5jc3NUZXh0ID0gYHRvcDogJHtjb29yZGluYXRlcy50b3B9cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGVmdDogJHtjb29yZGluYXRlcy5sZWZ0fXB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJpZ2h0OiAke2Nvb3JkaW5hdGVzLnJpZ2h0fXB4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJvdHRvbTogJHtjb29yZGluYXRlcy5ib3R0b219cHg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHotaW5kZXg6IDEwMDAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6IGJsb2NrO2A7XG5cbiAgICAgICAgICAgIGlmIChjb29yZGluYXRlcy5sZWZ0ID09PSBcImF1dG9cIikge1xuICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5tZW51LnN0eWxlLmxlZnQgPSBcImF1dG9cIjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKGNvb3JkaW5hdGVzLnRvcCA9PT0gXCJhdXRvXCIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudS5zdHlsZS50b3AgPSBcImF1dG9cIjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHNjcm9sbFRvKSB0aGlzLnNjcm9sbEludG9WaWV3KCk7XG5cbiAgICAgICAgICAgIHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgICAgICBsZXQgbWVudURpbWVuc2lvbnMgPSB7XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiB0aGlzLnRyaWJ1dGUubWVudS5vZmZzZXRXaWR0aCxcbiAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiB0aGlzLnRyaWJ1dGUubWVudS5vZmZzZXRIZWlnaHQsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICBsZXQgbWVudUlzT2ZmU2NyZWVuID0gdGhpcy5pc01lbnVPZmZTY3JlZW4oY29vcmRpbmF0ZXMsIG1lbnVEaW1lbnNpb25zKTtcblxuICAgICAgICAgICAgICAgIGxldCBtZW51SXNPZmZTY3JlZW5Ib3Jpem9udGFsbHkgPVxuICAgICAgICAgICAgICAgICAgICB3aW5kb3cuaW5uZXJXaWR0aCA+IG1lbnVEaW1lbnNpb25zLndpZHRoICYmIChtZW51SXNPZmZTY3JlZW4ubGVmdCB8fCBtZW51SXNPZmZTY3JlZW4ucmlnaHQpO1xuICAgICAgICAgICAgICAgIGxldCBtZW51SXNPZmZTY3JlZW5WZXJ0aWNhbGx5ID1cbiAgICAgICAgICAgICAgICAgICAgd2luZG93LmlubmVySGVpZ2h0ID4gbWVudURpbWVuc2lvbnMuaGVpZ2h0ICYmIChtZW51SXNPZmZTY3JlZW4udG9wIHx8IG1lbnVJc09mZlNjcmVlbi5ib3R0b20pO1xuICAgICAgICAgICAgICAgIGlmIChtZW51SXNPZmZTY3JlZW5Ib3Jpem9udGFsbHkgfHwgbWVudUlzT2ZmU2NyZWVuVmVydGljYWxseSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudS5zdHlsZS5jc3NUZXh0ID0gXCJkaXNwbGF5OiBub25lXCI7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucG9zaXRpb25NZW51QXRDYXJldChzY3JvbGxUbyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSwgMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnRyaWJ1dGUubWVudS5zdHlsZS5jc3NUZXh0ID0gXCJkaXNwbGF5OiBub25lXCI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzZWxlY3RFbGVtZW50KHRhcmdldEVsZW1lbnQsIHBhdGgsIG9mZnNldCkge1xuICAgICAgICBsZXQgcmFuZ2U7XG4gICAgICAgIGxldCBlbGVtID0gdGFyZ2V0RWxlbWVudDtcblxuICAgICAgICBpZiAocGF0aCkge1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBwYXRoLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgZWxlbSA9IGVsZW0uY2hpbGROb2Rlc1twYXRoW2ldXTtcbiAgICAgICAgICAgICAgICBpZiAoZWxlbSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgd2hpbGUgKGVsZW0ubGVuZ3RoIDwgb2Zmc2V0KSB7XG4gICAgICAgICAgICAgICAgICAgIG9mZnNldCAtPSBlbGVtLmxlbmd0aDtcbiAgICAgICAgICAgICAgICAgICAgZWxlbSA9IGVsZW0ubmV4dFNpYmxpbmc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChlbGVtLmNoaWxkTm9kZXMubGVuZ3RoID09PSAwICYmICFlbGVtLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICAgICBlbGVtID0gZWxlbS5wcmV2aW91c1NpYmxpbmc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGxldCBzZWwgPSB0aGlzLmdldFdpbmRvd1NlbGVjdGlvbigpO1xuXG4gICAgICAgIHJhbmdlID0gdGhpcy5nZXREb2N1bWVudCgpLmNyZWF0ZVJhbmdlKCk7XG4gICAgICAgIHJhbmdlLnNldFN0YXJ0KGVsZW0sIG9mZnNldCk7XG4gICAgICAgIHJhbmdlLnNldEVuZChlbGVtLCBvZmZzZXQpO1xuICAgICAgICByYW5nZS5jb2xsYXBzZSh0cnVlKTtcblxuICAgICAgICB0cnkge1xuICAgICAgICAgICAgc2VsLnJlbW92ZUFsbFJhbmdlcygpO1xuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7fVxuXG4gICAgICAgIHNlbC5hZGRSYW5nZShyYW5nZSk7XG4gICAgICAgIHRhcmdldEVsZW1lbnQuZm9jdXMoKTtcbiAgICB9XG5cbiAgICByZXBsYWNlVHJpZ2dlclRleHQodGV4dCwgcmVxdWlyZUxlYWRpbmdTcGFjZSwgaGFzVHJhaWxpbmdTcGFjZSwgb3JpZ2luYWxFdmVudCwgaXRlbSkge1xuICAgICAgICBsZXQgaW5mbyA9IHRoaXMuZ2V0VHJpZ2dlckluZm8oXG4gICAgICAgICAgICB0cnVlLFxuICAgICAgICAgICAgaGFzVHJhaWxpbmdTcGFjZSxcbiAgICAgICAgICAgIHJlcXVpcmVMZWFkaW5nU3BhY2UsXG4gICAgICAgICAgICB0aGlzLnRyaWJ1dGUuYWxsb3dTcGFjZXMsXG4gICAgICAgICAgICB0aGlzLnRyaWJ1dGUuYXV0b2NvbXBsZXRlTW9kZSxcbiAgICAgICAgKTtcblxuICAgICAgICBpZiAoaW5mbyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBsZXQgY29udGV4dCA9IHRoaXMudHJpYnV0ZS5jdXJyZW50O1xuICAgICAgICAgICAgbGV0IHJlcGxhY2VFdmVudCA9IG5ldyBDdXN0b21FdmVudChcInRyaWJ1dGUtcmVwbGFjZWRcIiwge1xuICAgICAgICAgICAgICAgIGRldGFpbDoge1xuICAgICAgICAgICAgICAgICAgICBpdGVtOiBpdGVtLFxuICAgICAgICAgICAgICAgICAgICBpbnN0YW5jZTogY29udGV4dCxcbiAgICAgICAgICAgICAgICAgICAgY29udGV4dDogaW5mbyxcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQ6IG9yaWdpbmFsRXZlbnQsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBpZiAoIXRoaXMuaXNDb250ZW50RWRpdGFibGUoY29udGV4dC5lbGVtZW50KSkge1xuICAgICAgICAgICAgICAgIGxldCBteUZpZWxkID0gdGhpcy50cmlidXRlLmN1cnJlbnQuZWxlbWVudDtcbiAgICAgICAgICAgICAgICBsZXQgdGV4dFN1ZmZpeCA9XG4gICAgICAgICAgICAgICAgICAgIHR5cGVvZiB0aGlzLnRyaWJ1dGUucmVwbGFjZVRleHRTdWZmaXggPT0gXCJzdHJpbmdcIiA/IHRoaXMudHJpYnV0ZS5yZXBsYWNlVGV4dFN1ZmZpeCA6IFwiIFwiO1xuICAgICAgICAgICAgICAgIHRleHQgKz0gdGV4dFN1ZmZpeDtcbiAgICAgICAgICAgICAgICBsZXQgc3RhcnRQb3MgPSBpbmZvLm1lbnRpb25Qb3NpdGlvbjtcbiAgICAgICAgICAgICAgICBsZXQgZW5kUG9zID0gaW5mby5tZW50aW9uUG9zaXRpb24gKyBpbmZvLm1lbnRpb25UZXh0Lmxlbmd0aCArIHRleHRTdWZmaXgubGVuZ3RoO1xuICAgICAgICAgICAgICAgIG15RmllbGQudmFsdWUgPVxuICAgICAgICAgICAgICAgICAgICBteUZpZWxkLnZhbHVlLnN1YnN0cmluZygwLCBzdGFydFBvcykgKyB0ZXh0ICsgbXlGaWVsZC52YWx1ZS5zdWJzdHJpbmcoZW5kUG9zLCBteUZpZWxkLnZhbHVlLmxlbmd0aCk7XG4gICAgICAgICAgICAgICAgbXlGaWVsZC5zZWxlY3Rpb25TdGFydCA9IHN0YXJ0UG9zICsgdGV4dC5sZW5ndGg7XG4gICAgICAgICAgICAgICAgbXlGaWVsZC5zZWxlY3Rpb25FbmQgPSBzdGFydFBvcyArIHRleHQubGVuZ3RoO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvLyBhZGQgYSBzcGFjZSB0byB0aGUgZW5kIG9mIHRoZSBwYXN0ZWQgdGV4dFxuICAgICAgICAgICAgICAgIGxldCB0ZXh0U3VmZml4ID1cbiAgICAgICAgICAgICAgICAgICAgdHlwZW9mIHRoaXMudHJpYnV0ZS5yZXBsYWNlVGV4dFN1ZmZpeCA9PSBcInN0cmluZ1wiID8gdGhpcy50cmlidXRlLnJlcGxhY2VUZXh0U3VmZml4IDogXCJcXHhBMFwiO1xuXG4gICAgICAgICAgICAgICAgaWYgKG9yaWdpbmFsRXZlbnQua2V5Q29kZSA9PT0gMTg4KSB7XG4gICAgICAgICAgICAgICAgICAgIHRleHRTdWZmaXggPSBcIixcIiArIHRleHRTdWZmaXg7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRleHQgKz0gdGV4dFN1ZmZpeDtcbiAgICAgICAgICAgICAgICB0aGlzLnBhc3RlSHRtbChcbiAgICAgICAgICAgICAgICAgICAgdGV4dCxcbiAgICAgICAgICAgICAgICAgICAgaW5mby5tZW50aW9uUG9zaXRpb24sXG4gICAgICAgICAgICAgICAgICAgIGluZm8ubWVudGlvblBvc2l0aW9uICsgaW5mby5tZW50aW9uVGV4dC5sZW5ndGggKyAhdGhpcy50cmlidXRlLmF1dG9jb21wbGV0ZU1vZGUsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29udGV4dC5lbGVtZW50LmRpc3BhdGNoRXZlbnQocmVwbGFjZUV2ZW50KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHBhc3RlSHRtbChodG1sLCBzdGFydFBvcywgZW5kUG9zKSB7XG4gICAgICAgIGxldCByYW5nZSwgc2VsLCBzZWxFbDtcbiAgICAgICAgc2VsID0gdGhpcy5nZXRXaW5kb3dTZWxlY3Rpb24oKTtcbiAgICAgICAgY29uc3QgeyBhbmNob3JPZmZzZXQsIGFuY2hvck5vZGUgfSA9IHNlbDtcbiAgICAgICAgaWYgKGFuY2hvck5vZGUuY2hpbGROb2RlcyAmJiBhbmNob3JOb2RlLmNoaWxkTm9kZXNbYW5jaG9yT2Zmc2V0XSkge1xuICAgICAgICAgICAgY29uc3QgY2hpbGQgPSBhbmNob3JOb2RlLmNoaWxkTm9kZXNbYW5jaG9yT2Zmc2V0XTtcbiAgICAgICAgICAgIGlmIChjaGlsZC5ub2RlVHlwZSA9PT0gTm9kZS5URVhUX05PREUpIHtcbiAgICAgICAgICAgICAgICBzZWxFbCA9IGNoaWxkO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChhbmNob3JPZmZzZXQgPiAwICYmIGNoaWxkLm5vZGVUeXBlID09PSBOb2RlLkVMRU1FTlRfTk9ERSkge1xuICAgICAgICAgICAgICAgIHNlbEVsID0gYW5jaG9yTm9kZS5jaGlsZE5vZGVzW2FuY2hvck9mZnNldCAtIDFdO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc2VsRWwgPSBzZWwuYW5jaG9yTm9kZTtcbiAgICAgICAgfVxuICAgICAgICByYW5nZSA9IHRoaXMuZ2V0RG9jdW1lbnQoKS5jcmVhdGVSYW5nZSgpO1xuICAgICAgICByYW5nZS5zZXRTdGFydChzZWxFbCwgc3RhcnRQb3MpO1xuICAgICAgICByYW5nZS5zZXRFbmQoc2VsRWwsIGVuZFBvcyk7XG4gICAgICAgIHJhbmdlLmRlbGV0ZUNvbnRlbnRzKCk7XG5cbiAgICAgICAgbGV0IGVsID0gdGhpcy5nZXREb2N1bWVudCgpLmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIGVsLmlubmVySFRNTCA9IGh0bWw7XG4gICAgICAgIGxldCBmcmFnID0gdGhpcy5nZXREb2N1bWVudCgpLmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKSxcbiAgICAgICAgICAgIG5vZGUsXG4gICAgICAgICAgICBsYXN0Tm9kZTtcbiAgICAgICAgd2hpbGUgKChub2RlID0gZWwuZmlyc3RDaGlsZCkpIHtcbiAgICAgICAgICAgIGxhc3ROb2RlID0gZnJhZy5hcHBlbmRDaGlsZChub2RlKTtcbiAgICAgICAgfVxuICAgICAgICByYW5nZS5pbnNlcnROb2RlKGZyYWcpO1xuXG4gICAgICAgIC8vIFByZXNlcnZlIHRoZSBzZWxlY3Rpb25cbiAgICAgICAgaWYgKGxhc3ROb2RlKSB7XG4gICAgICAgICAgICByYW5nZSA9IHJhbmdlLmNsb25lUmFuZ2UoKTtcbiAgICAgICAgICAgIHJhbmdlLnNldFN0YXJ0QWZ0ZXIobGFzdE5vZGUpO1xuICAgICAgICAgICAgcmFuZ2UuY29sbGFwc2UodHJ1ZSk7XG4gICAgICAgICAgICBzZWwucmVtb3ZlQWxsUmFuZ2VzKCk7XG4gICAgICAgICAgICBzZWwuYWRkUmFuZ2UocmFuZ2UpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2V0V2luZG93U2VsZWN0aW9uKCkge1xuICAgICAgICBpZiAodGhpcy50cmlidXRlLmNvbGxlY3Rpb24uaWZyYW1lKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy50cmlidXRlLmNvbGxlY3Rpb24uaWZyYW1lLmNvbnRlbnRXaW5kb3cuZ2V0U2VsZWN0aW9uKCk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gd2luZG93LmdldFNlbGVjdGlvbigpO1xuICAgIH1cblxuICAgIGdldE5vZGVQb3NpdGlvbkluUGFyZW50KGVsZW1lbnQpIHtcbiAgICAgICAgaWYgKGVsZW1lbnQucGFyZW50Tm9kZSA9PT0gbnVsbCkge1xuICAgICAgICAgICAgcmV0dXJuIDA7XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGVsZW1lbnQucGFyZW50Tm9kZS5jaGlsZE5vZGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgbm9kZSA9IGVsZW1lbnQucGFyZW50Tm9kZS5jaGlsZE5vZGVzW2ldO1xuXG4gICAgICAgICAgICBpZiAobm9kZSA9PT0gZWxlbWVudCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgZ2V0Q29udGVudEVkaXRhYmxlU2VsZWN0ZWRQYXRoKGN0eCkge1xuICAgICAgICBsZXQgc2VsID0gdGhpcy5nZXRXaW5kb3dTZWxlY3Rpb24oKTtcbiAgICAgICAgbGV0IHNlbGVjdGVkID0gc2VsLmFuY2hvck5vZGU7XG4gICAgICAgIGxldCBwYXRoID0gW107XG4gICAgICAgIGxldCBvZmZzZXQ7XG5cbiAgICAgICAgaWYgKHNlbGVjdGVkICE9IG51bGwpIHtcbiAgICAgICAgICAgIGxldCBpO1xuICAgICAgICAgICAgbGV0IGNlID0gc2VsZWN0ZWQuY29udGVudEVkaXRhYmxlO1xuICAgICAgICAgICAgd2hpbGUgKHNlbGVjdGVkICE9PSBudWxsICYmIGNlICE9PSBcInRydWVcIikge1xuICAgICAgICAgICAgICAgIGkgPSB0aGlzLmdldE5vZGVQb3NpdGlvbkluUGFyZW50KHNlbGVjdGVkKTtcbiAgICAgICAgICAgICAgICBwYXRoLnB1c2goaSk7XG4gICAgICAgICAgICAgICAgc2VsZWN0ZWQgPSBzZWxlY3RlZC5wYXJlbnROb2RlO1xuICAgICAgICAgICAgICAgIGlmIChzZWxlY3RlZCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICBjZSA9IHNlbGVjdGVkLmNvbnRlbnRFZGl0YWJsZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBwYXRoLnJldmVyc2UoKTtcblxuICAgICAgICAgICAgLy8gZ2V0UmFuZ2VBdCBtYXkgbm90IGV4aXN0LCBuZWVkIGFsdGVybmF0aXZlXG4gICAgICAgICAgICBvZmZzZXQgPSBzZWwuZ2V0UmFuZ2VBdCgwKS5zdGFydE9mZnNldDtcblxuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICBzZWxlY3RlZDogc2VsZWN0ZWQsXG4gICAgICAgICAgICAgICAgcGF0aDogcGF0aCxcbiAgICAgICAgICAgICAgICBvZmZzZXQ6IG9mZnNldCxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnZXRUZXh0UHJlY2VkaW5nQ3VycmVudFNlbGVjdGlvbigpIHtcbiAgICAgICAgbGV0IGNvbnRleHQgPSB0aGlzLnRyaWJ1dGUuY3VycmVudCxcbiAgICAgICAgICAgIHRleHQgPSBcIlwiO1xuXG4gICAgICAgIGlmICghdGhpcy5pc0NvbnRlbnRFZGl0YWJsZShjb250ZXh0LmVsZW1lbnQpKSB7XG4gICAgICAgICAgICBsZXQgdGV4dENvbXBvbmVudCA9IHRoaXMudHJpYnV0ZS5jdXJyZW50LmVsZW1lbnQ7XG4gICAgICAgICAgICBpZiAodGV4dENvbXBvbmVudCkge1xuICAgICAgICAgICAgICAgIGxldCBzdGFydFBvcyA9IHRleHRDb21wb25lbnQuc2VsZWN0aW9uU3RhcnQ7XG4gICAgICAgICAgICAgICAgaWYgKHRleHRDb21wb25lbnQudmFsdWUgJiYgc3RhcnRQb3MgPj0gMCkge1xuICAgICAgICAgICAgICAgICAgICB0ZXh0ID0gdGV4dENvbXBvbmVudC52YWx1ZS5zdWJzdHJpbmcoMCwgc3RhcnRQb3MpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGxldCBzZWxlY3RlZEVsZW0gPSB0aGlzLmdldFdpbmRvd1NlbGVjdGlvbigpLmFuY2hvck5vZGU7XG5cbiAgICAgICAgICAgIGlmIChzZWxlY3RlZEVsZW0gIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGFuY2hvck9mZnNldCA9IHRoaXMuZ2V0V2luZG93U2VsZWN0aW9uKCkuYW5jaG9yT2Zmc2V0O1xuICAgICAgICAgICAgICAgIGlmIChzZWxlY3RlZEVsZW0uY2hpbGROb2RlcyAmJiBzZWxlY3RlZEVsZW0uY2hpbGROb2Rlc1thbmNob3JPZmZzZXRdKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGNoaWxkID0gc2VsZWN0ZWRFbGVtLmNoaWxkTm9kZXNbYW5jaG9yT2Zmc2V0XTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGNoaWxkLm5vZGVUeXBlID09PSBOb2RlLlRFWFRfTk9ERSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dCA9IGNoaWxkLnRleHRDb250ZW50O1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGFuY2hvck9mZnNldCA+IDAgJiYgY2hpbGQubm9kZVR5cGUgPT09IE5vZGUuRUxFTUVOVF9OT0RFKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0ICs9IHNlbGVjdGVkRWxlbS5jaGlsZE5vZGVzW2FuY2hvck9mZnNldCAtIDFdLnRleHRDb250ZW50O1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHdvcmtpbmdOb2RlQ29udGVudCA9IHNlbGVjdGVkRWxlbS50ZXh0Q29udGVudDtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHNlbGVjdFN0YXJ0T2Zmc2V0ID0gdGhpcy5nZXRXaW5kb3dTZWxlY3Rpb24oKS5nZXRSYW5nZUF0KDApLnN0YXJ0T2Zmc2V0O1xuXG4gICAgICAgICAgICAgICAgICAgIGlmICh3b3JraW5nTm9kZUNvbnRlbnQgJiYgc2VsZWN0U3RhcnRPZmZzZXQgPj0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dCA9IHdvcmtpbmdOb2RlQ29udGVudC5zdWJzdHJpbmcoMCwgc2VsZWN0U3RhcnRPZmZzZXQpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0ZXh0O1xuICAgIH1cblxuICAgIGdldExhc3RXb3JkSW5UZXh0KHRleHQpIHtcbiAgICAgICAgdGV4dCA9IHRleHQucmVwbGFjZSgvXFx1MDBBMC9nLCBcIiBcIik7IC8vIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzI5ODUwNDA3L2hvdy1kby1pLXJlcGxhY2UtdW5pY29kZS1jaGFyYWN0ZXItdTAwYTAtd2l0aC1hLXNwYWNlLWluLWphdmFzY3JpcHRcbiAgICAgICAgbGV0IHdvcmRzQXJyYXkgPSB0ZXh0LnNwbGl0KFwiIFwiKTtcbiAgICAgICAgbGV0IHdvcmxkc0NvdW50ID0gd29yZHNBcnJheS5sZW5ndGggLSAxO1xuICAgICAgICByZXR1cm4gd29yZHNBcnJheVt3b3JsZHNDb3VudF0udHJpbSgpO1xuICAgIH1cblxuICAgIGdldFRyaWdnZXJJbmZvKG1lbnVBbHJlYWR5QWN0aXZlLCBoYXNUcmFpbGluZ1NwYWNlLCByZXF1aXJlTGVhZGluZ1NwYWNlLCBhbGxvd1NwYWNlcywgaXNBdXRvY29tcGxldGUpIHtcbiAgICAgICAgbGV0IGN0eCA9IHRoaXMudHJpYnV0ZS5jdXJyZW50O1xuICAgICAgICBsZXQgc2VsZWN0ZWQsIHBhdGgsIG9mZnNldDtcblxuICAgICAgICBpZiAoIXRoaXMuaXNDb250ZW50RWRpdGFibGUoY3R4LmVsZW1lbnQpKSB7XG4gICAgICAgICAgICBzZWxlY3RlZCA9IHRoaXMudHJpYnV0ZS5jdXJyZW50LmVsZW1lbnQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBsZXQgc2VsZWN0aW9uSW5mbyA9IHRoaXMuZ2V0Q29udGVudEVkaXRhYmxlU2VsZWN0ZWRQYXRoKGN0eCk7XG5cbiAgICAgICAgICAgIGlmIChzZWxlY3Rpb25JbmZvKSB7XG4gICAgICAgICAgICAgICAgc2VsZWN0ZWQgPSBzZWxlY3Rpb25JbmZvLnNlbGVjdGVkO1xuICAgICAgICAgICAgICAgIHBhdGggPSBzZWxlY3Rpb25JbmZvLnBhdGg7XG4gICAgICAgICAgICAgICAgb2Zmc2V0ID0gc2VsZWN0aW9uSW5mby5vZmZzZXQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgZWZmZWN0aXZlUmFuZ2UgPSB0aGlzLmdldFRleHRQcmVjZWRpbmdDdXJyZW50U2VsZWN0aW9uKCk7XG4gICAgICAgIGxldCBsYXN0V29yZE9mRWZmZWN0aXZlUmFuZ2UgPSB0aGlzLmdldExhc3RXb3JkSW5UZXh0KGVmZmVjdGl2ZVJhbmdlKTtcblxuICAgICAgICBpZiAoaXNBdXRvY29tcGxldGUpIHtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgbWVudGlvblBvc2l0aW9uOiBlZmZlY3RpdmVSYW5nZS5sZW5ndGggLSBsYXN0V29yZE9mRWZmZWN0aXZlUmFuZ2UubGVuZ3RoLFxuICAgICAgICAgICAgICAgIG1lbnRpb25UZXh0OiBsYXN0V29yZE9mRWZmZWN0aXZlUmFuZ2UsXG4gICAgICAgICAgICAgICAgbWVudGlvblNlbGVjdGVkRWxlbWVudDogc2VsZWN0ZWQsXG4gICAgICAgICAgICAgICAgbWVudGlvblNlbGVjdGVkUGF0aDogcGF0aCxcbiAgICAgICAgICAgICAgICBtZW50aW9uU2VsZWN0ZWRPZmZzZXQ6IG9mZnNldCxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZWZmZWN0aXZlUmFuZ2UgIT09IHVuZGVmaW5lZCAmJiBlZmZlY3RpdmVSYW5nZSAhPT0gbnVsbCkge1xuICAgICAgICAgICAgbGV0IG1vc3RSZWNlbnRUcmlnZ2VyQ2hhclBvcyA9IC0xO1xuICAgICAgICAgICAgbGV0IHRyaWdnZXJDaGFyO1xuXG4gICAgICAgICAgICB0aGlzLnRyaWJ1dGUuY29sbGVjdGlvbi5mb3JFYWNoKGNvbmZpZyA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IGMgPSBjb25maWcudHJpZ2dlcjtcbiAgICAgICAgICAgICAgICBsZXQgaWR4ID0gY29uZmlnLnJlcXVpcmVMZWFkaW5nU3BhY2VcbiAgICAgICAgICAgICAgICAgICAgPyB0aGlzLmxhc3RJbmRleFdpdGhMZWFkaW5nU3BhY2UoZWZmZWN0aXZlUmFuZ2UsIGMpXG4gICAgICAgICAgICAgICAgICAgIDogZWZmZWN0aXZlUmFuZ2UubGFzdEluZGV4T2YoYyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoaWR4ID4gbW9zdFJlY2VudFRyaWdnZXJDaGFyUG9zKSB7XG4gICAgICAgICAgICAgICAgICAgIG1vc3RSZWNlbnRUcmlnZ2VyQ2hhclBvcyA9IGlkeDtcbiAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckNoYXIgPSBjO1xuICAgICAgICAgICAgICAgICAgICByZXF1aXJlTGVhZGluZ1NwYWNlID0gY29uZmlnLnJlcXVpcmVMZWFkaW5nU3BhY2U7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICBtb3N0UmVjZW50VHJpZ2dlckNoYXJQb3MgPj0gMCAmJlxuICAgICAgICAgICAgICAgIChtb3N0UmVjZW50VHJpZ2dlckNoYXJQb3MgPT09IDAgfHxcbiAgICAgICAgICAgICAgICAgICAgIXJlcXVpcmVMZWFkaW5nU3BhY2UgfHxcbiAgICAgICAgICAgICAgICAgICAgL1tcXHhBMFxcc10vZy50ZXN0KGVmZmVjdGl2ZVJhbmdlLnN1YnN0cmluZyhtb3N0UmVjZW50VHJpZ2dlckNoYXJQb3MgLSAxLCBtb3N0UmVjZW50VHJpZ2dlckNoYXJQb3MpKSlcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGxldCBjdXJyZW50VHJpZ2dlclNuaXBwZXQgPSBlZmZlY3RpdmVSYW5nZS5zdWJzdHJpbmcoXG4gICAgICAgICAgICAgICAgICAgIG1vc3RSZWNlbnRUcmlnZ2VyQ2hhclBvcyArIDEsXG4gICAgICAgICAgICAgICAgICAgIGVmZmVjdGl2ZVJhbmdlLmxlbmd0aCxcbiAgICAgICAgICAgICAgICApO1xuXG4gICAgICAgICAgICAgICAgdHJpZ2dlckNoYXIgPSBlZmZlY3RpdmVSYW5nZS5zdWJzdHJpbmcobW9zdFJlY2VudFRyaWdnZXJDaGFyUG9zLCBtb3N0UmVjZW50VHJpZ2dlckNoYXJQb3MgKyAxKTtcbiAgICAgICAgICAgICAgICBsZXQgZmlyc3RTbmlwcGV0Q2hhciA9IGN1cnJlbnRUcmlnZ2VyU25pcHBldC5zdWJzdHJpbmcoMCwgMSk7XG4gICAgICAgICAgICAgICAgbGV0IGxlYWRpbmdTcGFjZSA9XG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRUcmlnZ2VyU25pcHBldC5sZW5ndGggPiAwICYmIChmaXJzdFNuaXBwZXRDaGFyID09PSBcIiBcIiB8fCBmaXJzdFNuaXBwZXRDaGFyID09PSBcIlxceEEwXCIpO1xuICAgICAgICAgICAgICAgIGlmIChoYXNUcmFpbGluZ1NwYWNlKSB7XG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRUcmlnZ2VyU25pcHBldCA9IGN1cnJlbnRUcmlnZ2VyU25pcHBldC50cmltKCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgbGV0IHJlZ2V4ID0gYWxsb3dTcGFjZXMgPyAvW15cXFMgXS9nIDogL1tcXHhBMFxcc10vZztcblxuICAgICAgICAgICAgICAgIHRoaXMudHJpYnV0ZS5oYXNUcmFpbGluZ1NwYWNlID0gcmVnZXgudGVzdChjdXJyZW50VHJpZ2dlclNuaXBwZXQpO1xuXG4gICAgICAgICAgICAgICAgaWYgKCFsZWFkaW5nU3BhY2UgJiYgKG1lbnVBbHJlYWR5QWN0aXZlIHx8ICFyZWdleC50ZXN0KGN1cnJlbnRUcmlnZ2VyU25pcHBldCkpKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZW50aW9uUG9zaXRpb246IG1vc3RSZWNlbnRUcmlnZ2VyQ2hhclBvcyxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lbnRpb25UZXh0OiBjdXJyZW50VHJpZ2dlclNuaXBwZXQsXG4gICAgICAgICAgICAgICAgICAgICAgICBtZW50aW9uU2VsZWN0ZWRFbGVtZW50OiBzZWxlY3RlZCxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lbnRpb25TZWxlY3RlZFBhdGg6IHBhdGgsXG4gICAgICAgICAgICAgICAgICAgICAgICBtZW50aW9uU2VsZWN0ZWRPZmZzZXQ6IG9mZnNldCxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lbnRpb25UcmlnZ2VyQ2hhcjogdHJpZ2dlckNoYXIsXG4gICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgbGFzdEluZGV4V2l0aExlYWRpbmdTcGFjZShzdHIsIGNoYXIpIHtcbiAgICAgICAgbGV0IHJldmVyc2VkU3RyID0gc3RyXG4gICAgICAgICAgICAuc3BsaXQoXCJcIilcbiAgICAgICAgICAgIC5yZXZlcnNlKClcbiAgICAgICAgICAgIC5qb2luKFwiXCIpO1xuICAgICAgICBsZXQgaW5kZXggPSAtMTtcblxuICAgICAgICBmb3IgKGxldCBjaWR4ID0gMCwgbGVuID0gc3RyLmxlbmd0aDsgY2lkeCA8IGxlbjsgY2lkeCsrKSB7XG4gICAgICAgICAgICBsZXQgZmlyc3RDaGFyID0gY2lkeCA9PT0gc3RyLmxlbmd0aCAtIDE7XG4gICAgICAgICAgICBsZXQgbGVhZGluZ1NwYWNlID0gL1xccy8udGVzdChyZXZlcnNlZFN0cltjaWR4ICsgMV0pO1xuICAgICAgICAgICAgbGV0IG1hdGNoID0gY2hhciA9PT0gcmV2ZXJzZWRTdHJbY2lkeF07XG5cbiAgICAgICAgICAgIGlmIChtYXRjaCAmJiAoZmlyc3RDaGFyIHx8IGxlYWRpbmdTcGFjZSkpIHtcbiAgICAgICAgICAgICAgICBpbmRleCA9IHN0ci5sZW5ndGggLSAxIC0gY2lkeDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBpbmRleDtcbiAgICB9XG5cbiAgICBpc0NvbnRlbnRFZGl0YWJsZShlbGVtZW50KSB7XG4gICAgICAgIGlmICghZWxlbWVudCkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBlbGVtZW50Lm5vZGVOYW1lICE9PSBcIklOUFVUXCIgJiYgZWxlbWVudC5ub2RlTmFtZSAhPT0gXCJURVhUQVJFQVwiO1xuICAgIH1cblxuICAgIGlzTWVudU9mZlNjcmVlbihjb29yZGluYXRlcywgbWVudURpbWVuc2lvbnMpIHtcbiAgICAgICAgbGV0IHdpbmRvd1dpZHRoID0gd2luZG93LmlubmVyV2lkdGg7XG4gICAgICAgIGxldCB3aW5kb3dIZWlnaHQgPSB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgICAgIGxldCBkb2MgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ7XG4gICAgICAgIGxldCB3aW5kb3dMZWZ0ID0gKHdpbmRvdy5wYWdlWE9mZnNldCB8fCBkb2Muc2Nyb2xsTGVmdCkgLSAoZG9jLmNsaWVudExlZnQgfHwgMCk7XG4gICAgICAgIGxldCB3aW5kb3dUb3AgPSAod2luZG93LnBhZ2VZT2Zmc2V0IHx8IGRvYy5zY3JvbGxUb3ApIC0gKGRvYy5jbGllbnRUb3AgfHwgMCk7XG5cbiAgICAgICAgbGV0IG1lbnVUb3AgPVxuICAgICAgICAgICAgdHlwZW9mIGNvb3JkaW5hdGVzLnRvcCA9PT0gXCJudW1iZXJcIlxuICAgICAgICAgICAgICAgID8gY29vcmRpbmF0ZXMudG9wXG4gICAgICAgICAgICAgICAgOiB3aW5kb3dUb3AgKyB3aW5kb3dIZWlnaHQgLSBjb29yZGluYXRlcy5ib3R0b20gLSBtZW51RGltZW5zaW9ucy5oZWlnaHQ7XG4gICAgICAgIGxldCBtZW51UmlnaHQgPVxuICAgICAgICAgICAgdHlwZW9mIGNvb3JkaW5hdGVzLnJpZ2h0ID09PSBcIm51bWJlclwiID8gY29vcmRpbmF0ZXMucmlnaHQgOiBjb29yZGluYXRlcy5sZWZ0ICsgbWVudURpbWVuc2lvbnMud2lkdGg7XG4gICAgICAgIGxldCBtZW51Qm90dG9tID1cbiAgICAgICAgICAgIHR5cGVvZiBjb29yZGluYXRlcy5ib3R0b20gPT09IFwibnVtYmVyXCIgPyBjb29yZGluYXRlcy5ib3R0b20gOiBjb29yZGluYXRlcy50b3AgKyBtZW51RGltZW5zaW9ucy5oZWlnaHQ7XG4gICAgICAgIGxldCBtZW51TGVmdCA9XG4gICAgICAgICAgICB0eXBlb2YgY29vcmRpbmF0ZXMubGVmdCA9PT0gXCJudW1iZXJcIlxuICAgICAgICAgICAgICAgID8gY29vcmRpbmF0ZXMubGVmdFxuICAgICAgICAgICAgICAgIDogd2luZG93TGVmdCArIHdpbmRvd1dpZHRoIC0gY29vcmRpbmF0ZXMucmlnaHQgLSBtZW51RGltZW5zaW9ucy53aWR0aDtcblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdG9wOiBtZW51VG9wIDwgTWF0aC5mbG9vcih3aW5kb3dUb3ApLFxuICAgICAgICAgICAgcmlnaHQ6IG1lbnVSaWdodCA+IE1hdGguY2VpbCh3aW5kb3dMZWZ0ICsgd2luZG93V2lkdGgpLFxuICAgICAgICAgICAgYm90dG9tOiBtZW51Qm90dG9tID4gTWF0aC5jZWlsKHdpbmRvd1RvcCArIHdpbmRvd0hlaWdodCksXG4gICAgICAgICAgICBsZWZ0OiBtZW51TGVmdCA8IE1hdGguZmxvb3Iod2luZG93TGVmdCksXG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgZ2V0TWVudURpbWVuc2lvbnMoKSB7XG4gICAgICAgIC8vIFdpZHRoIG9mIHRoZSBtZW51IGRlcGVuZHMgb2YgaXRzIGNvbnRlbnRzIGFuZCBwb3NpdGlvblxuICAgICAgICAvLyBXZSBtdXN0IGNoZWNrIHdoYXQgaXRzIHdpZHRoIHdvdWxkIGJlIHdpdGhvdXQgYW55IG9ic3RydWN0aW9uXG4gICAgICAgIC8vIFRoaXMgd2F5LCB3ZSBjYW4gYWNoaWV2ZSBnb29kIHBvc2l0aW9uaW5nIGZvciBmbGlwcGluZyB0aGUgbWVudVxuICAgICAgICBsZXQgZGltZW5zaW9ucyA9IHtcbiAgICAgICAgICAgIHdpZHRoOiBudWxsLFxuICAgICAgICAgICAgaGVpZ2h0OiBudWxsLFxuICAgICAgICB9O1xuXG4gICAgICAgIHRoaXMudHJpYnV0ZS5tZW51LnN0eWxlLmNzc1RleHQgPSBgdG9wOiAwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZWZ0OiAwcHg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogZml4ZWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB6SW5kZXg6IDEwMDAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aXNpYmlsaXR5OyBoaWRkZW47YDtcbiAgICAgICAgZGltZW5zaW9ucy53aWR0aCA9IHRoaXMudHJpYnV0ZS5tZW51Lm9mZnNldFdpZHRoO1xuICAgICAgICBkaW1lbnNpb25zLmhlaWdodCA9IHRoaXMudHJpYnV0ZS5tZW51Lm9mZnNldEhlaWdodDtcblxuICAgICAgICB0aGlzLnRyaWJ1dGUubWVudS5zdHlsZS5jc3NUZXh0ID0gYGRpc3BsYXk6IG5vbmU7YDtcblxuICAgICAgICByZXR1cm4gZGltZW5zaW9ucztcbiAgICB9XG5cbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmVcbiAgICBnZXRUZXh0QXJlYU9ySW5wdXRVbmRlcmxpbmVQb3NpdGlvbihlbGVtZW50LCBwb3NpdGlvbiwgZmxpcHBlZCkge1xuICAgICAgICBsZXQgcHJvcGVydGllcyA9IFtcbiAgICAgICAgICAgIFwiZGlyZWN0aW9uXCIsXG4gICAgICAgICAgICBcImJveFNpemluZ1wiLFxuICAgICAgICAgICAgXCJ3aWR0aFwiLFxuICAgICAgICAgICAgXCJoZWlnaHRcIixcbiAgICAgICAgICAgIFwib3ZlcmZsb3dYXCIsXG4gICAgICAgICAgICBcIm92ZXJmbG93WVwiLFxuICAgICAgICAgICAgXCJib3JkZXJUb3BXaWR0aFwiLFxuICAgICAgICAgICAgXCJib3JkZXJSaWdodFdpZHRoXCIsXG4gICAgICAgICAgICBcImJvcmRlckJvdHRvbVdpZHRoXCIsXG4gICAgICAgICAgICBcImJvcmRlckxlZnRXaWR0aFwiLFxuICAgICAgICAgICAgXCJwYWRkaW5nVG9wXCIsXG4gICAgICAgICAgICBcInBhZGRpbmdSaWdodFwiLFxuICAgICAgICAgICAgXCJwYWRkaW5nQm90dG9tXCIsXG4gICAgICAgICAgICBcInBhZGRpbmdMZWZ0XCIsXG4gICAgICAgICAgICBcImZvbnRTdHlsZVwiLFxuICAgICAgICAgICAgXCJmb250VmFyaWFudFwiLFxuICAgICAgICAgICAgXCJmb250V2VpZ2h0XCIsXG4gICAgICAgICAgICBcImZvbnRTdHJldGNoXCIsXG4gICAgICAgICAgICBcImZvbnRTaXplXCIsXG4gICAgICAgICAgICBcImZvbnRTaXplQWRqdXN0XCIsXG4gICAgICAgICAgICBcImxpbmVIZWlnaHRcIixcbiAgICAgICAgICAgIFwiZm9udEZhbWlseVwiLFxuICAgICAgICAgICAgXCJ0ZXh0QWxpZ25cIixcbiAgICAgICAgICAgIFwidGV4dFRyYW5zZm9ybVwiLFxuICAgICAgICAgICAgXCJ0ZXh0SW5kZW50XCIsXG4gICAgICAgICAgICBcInRleHREZWNvcmF0aW9uXCIsXG4gICAgICAgICAgICBcImxldHRlclNwYWNpbmdcIixcbiAgICAgICAgICAgIFwid29yZFNwYWNpbmdcIixcbiAgICAgICAgXTtcblxuICAgICAgICBsZXQgaXNGaXJlZm94ID0gd2luZG93Lm1veklubmVyU2NyZWVuWCAhPT0gbnVsbDtcblxuICAgICAgICBsZXQgZGl2ID0gdGhpcy5nZXREb2N1bWVudCgpLmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgIGRpdi5pZCA9IFwiaW5wdXQtdGV4dGFyZWEtY2FyZXQtcG9zaXRpb24tbWlycm9yLWRpdlwiO1xuICAgICAgICB0aGlzLmdldERvY3VtZW50KCkuYm9keS5hcHBlbmRDaGlsZChkaXYpO1xuXG4gICAgICAgIGxldCBzdHlsZSA9IGRpdi5zdHlsZTtcbiAgICAgICAgbGV0IGNvbXB1dGVkID0gd2luZG93LmdldENvbXB1dGVkU3R5bGUgPyBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpIDogZWxlbWVudC5jdXJyZW50U3R5bGU7XG5cbiAgICAgICAgc3R5bGUud2hpdGVTcGFjZSA9IFwicHJlLXdyYXBcIjtcbiAgICAgICAgaWYgKGVsZW1lbnQubm9kZU5hbWUgIT09IFwiSU5QVVRcIikge1xuICAgICAgICAgICAgc3R5bGUud29yZFdyYXAgPSBcImJyZWFrLXdvcmRcIjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIHBvc2l0aW9uIG9mZi1zY3JlZW5cbiAgICAgICAgc3R5bGUucG9zaXRpb24gPSBcImFic29sdXRlXCI7XG4gICAgICAgIHN0eWxlLnZpc2liaWxpdHkgPSBcImhpZGRlblwiO1xuXG4gICAgICAgIC8vIHRyYW5zZmVyIHRoZSBlbGVtZW50J3MgcHJvcGVydGllcyB0byB0aGUgZGl2XG4gICAgICAgIHByb3BlcnRpZXMuZm9yRWFjaChwcm9wID0+IHtcbiAgICAgICAgICAgIHN0eWxlW3Byb3BdID0gY29tcHV0ZWRbcHJvcF07XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmIChpc0ZpcmVmb3gpIHtcbiAgICAgICAgICAgIHN0eWxlLndpZHRoID0gYCR7cGFyc2VJbnQoY29tcHV0ZWQud2lkdGgpIC0gMn1weGA7XG4gICAgICAgICAgICBpZiAoZWxlbWVudC5zY3JvbGxIZWlnaHQgPiBwYXJzZUludChjb21wdXRlZC5oZWlnaHQpKSBzdHlsZS5vdmVyZmxvd1kgPSBcInNjcm9sbFwiO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc3R5bGUub3ZlcmZsb3cgPSBcImhpZGRlblwiO1xuICAgICAgICB9XG5cbiAgICAgICAgZGl2LnRleHRDb250ZW50ID0gZWxlbWVudC52YWx1ZS5zdWJzdHJpbmcoMCwgcG9zaXRpb24pO1xuXG4gICAgICAgIGlmIChlbGVtZW50Lm5vZGVOYW1lID09PSBcIklOUFVUXCIpIHtcbiAgICAgICAgICAgIGRpdi50ZXh0Q29udGVudCA9IGRpdi50ZXh0Q29udGVudC5yZXBsYWNlKC9cXHMvZywgXCLCoFwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBzcGFuID0gdGhpcy5nZXREb2N1bWVudCgpLmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICBzcGFuLnRleHRDb250ZW50ID0gZWxlbWVudC52YWx1ZS5zdWJzdHJpbmcocG9zaXRpb24pIHx8IFwiLlwiO1xuICAgICAgICBkaXYuYXBwZW5kQ2hpbGQoc3Bhbik7XG5cbiAgICAgICAgbGV0IHJlY3QgPSBlbGVtZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICBsZXQgZG9jID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuICAgICAgICBsZXQgd2luZG93TGVmdCA9ICh3aW5kb3cucGFnZVhPZmZzZXQgfHwgZG9jLnNjcm9sbExlZnQpIC0gKGRvYy5jbGllbnRMZWZ0IHx8IDApO1xuICAgICAgICBsZXQgd2luZG93VG9wID0gKHdpbmRvdy5wYWdlWU9mZnNldCB8fCBkb2Muc2Nyb2xsVG9wKSAtIChkb2MuY2xpZW50VG9wIHx8IDApO1xuXG4gICAgICAgIGxldCBjb29yZGluYXRlcyA9IHtcbiAgICAgICAgICAgIHRvcDpcbiAgICAgICAgICAgICAgICByZWN0LnRvcCArXG4gICAgICAgICAgICAgICAgd2luZG93VG9wICtcbiAgICAgICAgICAgICAgICBzcGFuLm9mZnNldFRvcCArXG4gICAgICAgICAgICAgICAgcGFyc2VJbnQoY29tcHV0ZWQuYm9yZGVyVG9wV2lkdGgpICtcbiAgICAgICAgICAgICAgICBwYXJzZUludChjb21wdXRlZC5mb250U2l6ZSkgLVxuICAgICAgICAgICAgICAgIGVsZW1lbnQuc2Nyb2xsVG9wLFxuICAgICAgICAgICAgbGVmdDogcmVjdC5sZWZ0ICsgd2luZG93TGVmdCArIHNwYW4ub2Zmc2V0TGVmdCArIHBhcnNlSW50KGNvbXB1dGVkLmJvcmRlckxlZnRXaWR0aCksXG4gICAgICAgIH07XG5cbiAgICAgICAgbGV0IHdpbmRvd1dpZHRoID0gd2luZG93LmlubmVyV2lkdGg7XG4gICAgICAgIGxldCB3aW5kb3dIZWlnaHQgPSB3aW5kb3cuaW5uZXJIZWlnaHQ7XG5cbiAgICAgICAgbGV0IG1lbnVEaW1lbnNpb25zID0gdGhpcy5nZXRNZW51RGltZW5zaW9ucygpO1xuICAgICAgICBsZXQgbWVudUlzT2ZmU2NyZWVuID0gdGhpcy5pc01lbnVPZmZTY3JlZW4oY29vcmRpbmF0ZXMsIG1lbnVEaW1lbnNpb25zKTtcblxuICAgICAgICBpZiAobWVudUlzT2ZmU2NyZWVuLnJpZ2h0KSB7XG4gICAgICAgICAgICBjb29yZGluYXRlcy5yaWdodCA9IHdpbmRvd1dpZHRoIC0gY29vcmRpbmF0ZXMubGVmdDtcbiAgICAgICAgICAgIGNvb3JkaW5hdGVzLmxlZnQgPSBcImF1dG9cIjtcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBwYXJlbnRIZWlnaHQgPSB0aGlzLnRyaWJ1dGUubWVudUNvbnRhaW5lclxuICAgICAgICAgICAgPyB0aGlzLnRyaWJ1dGUubWVudUNvbnRhaW5lci5vZmZzZXRIZWlnaHRcbiAgICAgICAgICAgIDogdGhpcy5nZXREb2N1bWVudCgpLmJvZHkub2Zmc2V0SGVpZ2h0O1xuXG4gICAgICAgIGlmIChtZW51SXNPZmZTY3JlZW4uYm90dG9tKSB7XG4gICAgICAgICAgICBsZXQgcGFyZW50UmVjdCA9IHRoaXMudHJpYnV0ZS5tZW51Q29udGFpbmVyXG4gICAgICAgICAgICAgICAgPyB0aGlzLnRyaWJ1dGUubWVudUNvbnRhaW5lci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICAgICAgICAgICAgICAgIDogdGhpcy5nZXREb2N1bWVudCgpLmJvZHkuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICBsZXQgc2Nyb2xsU3RpbGxBdmFpbGFibGUgPSBwYXJlbnRIZWlnaHQgLSAod2luZG93SGVpZ2h0IC0gcGFyZW50UmVjdC50b3ApO1xuXG4gICAgICAgICAgICBjb29yZGluYXRlcy5ib3R0b20gPSBzY3JvbGxTdGlsbEF2YWlsYWJsZSArICh3aW5kb3dIZWlnaHQgLSByZWN0LnRvcCAtIHNwYW4ub2Zmc2V0VG9wKTtcbiAgICAgICAgICAgIGNvb3JkaW5hdGVzLnRvcCA9IFwiYXV0b1wiO1xuICAgICAgICB9XG5cbiAgICAgICAgbWVudUlzT2ZmU2NyZWVuID0gdGhpcy5pc01lbnVPZmZTY3JlZW4oY29vcmRpbmF0ZXMsIG1lbnVEaW1lbnNpb25zKTtcbiAgICAgICAgaWYgKG1lbnVJc09mZlNjcmVlbi5sZWZ0KSB7XG4gICAgICAgICAgICBjb29yZGluYXRlcy5sZWZ0ID1cbiAgICAgICAgICAgICAgICB3aW5kb3dXaWR0aCA+IG1lbnVEaW1lbnNpb25zLndpZHRoID8gd2luZG93TGVmdCArIHdpbmRvd1dpZHRoIC0gbWVudURpbWVuc2lvbnMud2lkdGggOiB3aW5kb3dMZWZ0O1xuICAgICAgICAgICAgZGVsZXRlIGNvb3JkaW5hdGVzLnJpZ2h0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChtZW51SXNPZmZTY3JlZW4udG9wKSB7XG4gICAgICAgICAgICBjb29yZGluYXRlcy50b3AgPVxuICAgICAgICAgICAgICAgIHdpbmRvd0hlaWdodCA+IG1lbnVEaW1lbnNpb25zLmhlaWdodCA/IHdpbmRvd1RvcCArIHdpbmRvd0hlaWdodCAtIG1lbnVEaW1lbnNpb25zLmhlaWdodCA6IHdpbmRvd1RvcDtcbiAgICAgICAgICAgIGRlbGV0ZSBjb29yZGluYXRlcy5ib3R0b207XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmdldERvY3VtZW50KCkuYm9keS5yZW1vdmVDaGlsZChkaXYpO1xuICAgICAgICByZXR1cm4gY29vcmRpbmF0ZXM7XG4gICAgfVxuXG4gICAgZ2V0Q29udGVudEVkaXRhYmxlQ2FyZXRQb3NpdGlvbihzZWxlY3RlZE5vZGVQb3NpdGlvbikge1xuICAgICAgICBsZXQgbWFya2VyVGV4dENoYXIgPSBcIu+7v1wiO1xuICAgICAgICBsZXQgbWFya2VyRWwsXG4gICAgICAgICAgICBtYXJrZXJJZCA9IGBzZWxfJHtuZXcgRGF0ZSgpLmdldFRpbWUoKX1fJHtNYXRoLnJhbmRvbSgpXG4gICAgICAgICAgICAgICAgLnRvU3RyaW5nKClcbiAgICAgICAgICAgICAgICAuc3Vic3RyKDIpfWA7XG4gICAgICAgIGxldCByYW5nZTtcbiAgICAgICAgbGV0IHNlbCA9IHRoaXMuZ2V0V2luZG93U2VsZWN0aW9uKCk7XG4gICAgICAgIGxldCBwcmV2UmFuZ2UgPSBzZWwuZ2V0UmFuZ2VBdCgwKTtcblxuICAgICAgICByYW5nZSA9IHRoaXMuZ2V0RG9jdW1lbnQoKS5jcmVhdGVSYW5nZSgpO1xuICAgICAgICByYW5nZS5zZXRTdGFydChzZWwuYW5jaG9yTm9kZSwgc2VsZWN0ZWROb2RlUG9zaXRpb24pO1xuICAgICAgICByYW5nZS5zZXRFbmQoc2VsLmFuY2hvck5vZGUsIHNlbGVjdGVkTm9kZVBvc2l0aW9uKTtcblxuICAgICAgICByYW5nZS5jb2xsYXBzZShmYWxzZSk7XG5cbiAgICAgICAgLy8gQ3JlYXRlIHRoZSBtYXJrZXIgZWxlbWVudCBjb250YWluaW5nIGEgc2luZ2xlIGludmlzaWJsZSBjaGFyYWN0ZXIgdXNpbmcgRE9NIG1ldGhvZHMgYW5kIGluc2VydCBpdFxuICAgICAgICBtYXJrZXJFbCA9IHRoaXMuZ2V0RG9jdW1lbnQoKS5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICAgICAgbWFya2VyRWwuaWQgPSBtYXJrZXJJZDtcblxuICAgICAgICBtYXJrZXJFbC5hcHBlbmRDaGlsZCh0aGlzLmdldERvY3VtZW50KCkuY3JlYXRlVGV4dE5vZGUobWFya2VyVGV4dENoYXIpKTtcbiAgICAgICAgcmFuZ2UuaW5zZXJ0Tm9kZShtYXJrZXJFbCk7XG4gICAgICAgIHNlbC5yZW1vdmVBbGxSYW5nZXMoKTtcbiAgICAgICAgc2VsLmFkZFJhbmdlKHByZXZSYW5nZSk7XG5cbiAgICAgICAgbGV0IHJlY3QgPSBtYXJrZXJFbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgbGV0IGRvYyA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcbiAgICAgICAgbGV0IHdpbmRvd0xlZnQgPSAod2luZG93LnBhZ2VYT2Zmc2V0IHx8IGRvYy5zY3JvbGxMZWZ0KSAtIChkb2MuY2xpZW50TGVmdCB8fCAwKTtcbiAgICAgICAgbGV0IHdpbmRvd1RvcCA9ICh3aW5kb3cucGFnZVlPZmZzZXQgfHwgZG9jLnNjcm9sbFRvcCkgLSAoZG9jLmNsaWVudFRvcCB8fCAwKTtcbiAgICAgICAgbGV0IGNvb3JkaW5hdGVzID0ge1xuICAgICAgICAgICAgbGVmdDogcmVjdC5sZWZ0ICsgd2luZG93TGVmdCxcbiAgICAgICAgICAgIHRvcDogcmVjdC50b3AgKyBtYXJrZXJFbC5vZmZzZXRIZWlnaHQgKyB3aW5kb3dUb3AsXG4gICAgICAgIH07XG4gICAgICAgIGxldCB3aW5kb3dXaWR0aCA9IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgICAgICBsZXQgd2luZG93SGVpZ2h0ID0gd2luZG93LmlubmVySGVpZ2h0O1xuXG4gICAgICAgIGxldCBtZW51RGltZW5zaW9ucyA9IHRoaXMuZ2V0TWVudURpbWVuc2lvbnMoKTtcbiAgICAgICAgbGV0IG1lbnVJc09mZlNjcmVlbiA9IHRoaXMuaXNNZW51T2ZmU2NyZWVuKGNvb3JkaW5hdGVzLCBtZW51RGltZW5zaW9ucyk7XG5cbiAgICAgICAgaWYgKG1lbnVJc09mZlNjcmVlbi5yaWdodCkge1xuICAgICAgICAgICAgY29vcmRpbmF0ZXMubGVmdCA9IFwiYXV0b1wiO1xuICAgICAgICAgICAgY29vcmRpbmF0ZXMucmlnaHQgPSB3aW5kb3dXaWR0aCAtIHJlY3QubGVmdCAtIHdpbmRvd0xlZnQ7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgcGFyZW50SGVpZ2h0ID0gdGhpcy50cmlidXRlLm1lbnVDb250YWluZXJcbiAgICAgICAgICAgID8gdGhpcy50cmlidXRlLm1lbnVDb250YWluZXIub2Zmc2V0SGVpZ2h0XG4gICAgICAgICAgICA6IHRoaXMuZ2V0RG9jdW1lbnQoKS5ib2R5Lm9mZnNldEhlaWdodDtcblxuICAgICAgICBpZiAobWVudUlzT2ZmU2NyZWVuLmJvdHRvbSkge1xuICAgICAgICAgICAgbGV0IHBhcmVudFJlY3QgPSB0aGlzLnRyaWJ1dGUubWVudUNvbnRhaW5lclxuICAgICAgICAgICAgICAgID8gdGhpcy50cmlidXRlLm1lbnVDb250YWluZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICAgICAgICAgICAgICA6IHRoaXMuZ2V0RG9jdW1lbnQoKS5ib2R5LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgICAgbGV0IHNjcm9sbFN0aWxsQXZhaWxhYmxlID0gcGFyZW50SGVpZ2h0IC0gKHdpbmRvd0hlaWdodCAtIHBhcmVudFJlY3QudG9wKTtcblxuICAgICAgICAgICAgY29vcmRpbmF0ZXMudG9wID0gXCJhdXRvXCI7XG4gICAgICAgICAgICBjb29yZGluYXRlcy5ib3R0b20gPSBzY3JvbGxTdGlsbEF2YWlsYWJsZSArICh3aW5kb3dIZWlnaHQgLSByZWN0LnRvcCk7XG4gICAgICAgIH1cblxuICAgICAgICBtZW51SXNPZmZTY3JlZW4gPSB0aGlzLmlzTWVudU9mZlNjcmVlbihjb29yZGluYXRlcywgbWVudURpbWVuc2lvbnMpO1xuICAgICAgICBpZiAobWVudUlzT2ZmU2NyZWVuLmxlZnQpIHtcbiAgICAgICAgICAgIGNvb3JkaW5hdGVzLmxlZnQgPVxuICAgICAgICAgICAgICAgIHdpbmRvd1dpZHRoID4gbWVudURpbWVuc2lvbnMud2lkdGggPyB3aW5kb3dMZWZ0ICsgd2luZG93V2lkdGggLSBtZW51RGltZW5zaW9ucy53aWR0aCA6IHdpbmRvd0xlZnQ7XG4gICAgICAgICAgICBkZWxldGUgY29vcmRpbmF0ZXMucmlnaHQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1lbnVJc09mZlNjcmVlbi50b3ApIHtcbiAgICAgICAgICAgIGNvb3JkaW5hdGVzLnRvcCA9XG4gICAgICAgICAgICAgICAgd2luZG93SGVpZ2h0ID4gbWVudURpbWVuc2lvbnMuaGVpZ2h0ID8gd2luZG93VG9wICsgd2luZG93SGVpZ2h0IC0gbWVudURpbWVuc2lvbnMuaGVpZ2h0IDogd2luZG93VG9wO1xuICAgICAgICAgICAgZGVsZXRlIGNvb3JkaW5hdGVzLmJvdHRvbTtcbiAgICAgICAgfVxuXG4gICAgICAgIG1hcmtlckVsLnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQobWFya2VyRWwpO1xuICAgICAgICByZXR1cm4gY29vcmRpbmF0ZXM7XG4gICAgfVxuXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgc2Nyb2xsSW50b1ZpZXcoZWxlbSkge1xuICAgICAgICBsZXQgcmVhc29uYWJsZUJ1ZmZlciA9IDIwLFxuICAgICAgICAgICAgY2xpZW50UmVjdDtcbiAgICAgICAgbGV0IG1heFNjcm9sbERpc3BsYWNlbWVudCA9IDEwMDtcbiAgICAgICAgbGV0IGUgPSB0aGlzLm1lbnU7XG5cbiAgICAgICAgaWYgKHR5cGVvZiBlID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cbiAgICAgICAgd2hpbGUgKGNsaWVudFJlY3QgPT09IHVuZGVmaW5lZCB8fCBjbGllbnRSZWN0LmhlaWdodCA9PT0gMCkge1xuICAgICAgICAgICAgY2xpZW50UmVjdCA9IGUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG5cbiAgICAgICAgICAgIGlmIChjbGllbnRSZWN0LmhlaWdodCA9PT0gMCkge1xuICAgICAgICAgICAgICAgIGUgPSBlLmNoaWxkTm9kZXNbMF07XG4gICAgICAgICAgICAgICAgaWYgKGUgPT09IHVuZGVmaW5lZCB8fCAhZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBlbGVtVG9wID0gY2xpZW50UmVjdC50b3A7XG4gICAgICAgIGxldCBlbGVtQm90dG9tID0gZWxlbVRvcCArIGNsaWVudFJlY3QuaGVpZ2h0O1xuXG4gICAgICAgIGlmIChlbGVtVG9wIDwgMCkge1xuICAgICAgICAgICAgd2luZG93LnNjcm9sbFRvKDAsIHdpbmRvdy5wYWdlWU9mZnNldCArIGNsaWVudFJlY3QudG9wIC0gcmVhc29uYWJsZUJ1ZmZlcik7XG4gICAgICAgIH0gZWxzZSBpZiAoZWxlbUJvdHRvbSA+IHdpbmRvdy5pbm5lckhlaWdodCkge1xuICAgICAgICAgICAgbGV0IG1heFkgPSB3aW5kb3cucGFnZVlPZmZzZXQgKyBjbGllbnRSZWN0LnRvcCAtIHJlYXNvbmFibGVCdWZmZXI7XG5cbiAgICAgICAgICAgIGlmIChtYXhZIC0gd2luZG93LnBhZ2VZT2Zmc2V0ID4gbWF4U2Nyb2xsRGlzcGxhY2VtZW50KSB7XG4gICAgICAgICAgICAgICAgbWF4WSA9IHdpbmRvdy5wYWdlWU9mZnNldCArIG1heFNjcm9sbERpc3BsYWNlbWVudDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbGV0IHRhcmdldFkgPSB3aW5kb3cucGFnZVlPZmZzZXQgLSAod2luZG93LmlubmVySGVpZ2h0IC0gZWxlbUJvdHRvbSk7XG5cbiAgICAgICAgICAgIGlmICh0YXJnZXRZID4gbWF4WSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFkgPSBtYXhZO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB3aW5kb3cuc2Nyb2xsVG8oMCwgdGFyZ2V0WSk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IFRyaWJ1dGVSYW5nZTtcbiIsIi8vIFRoYW5rcyB0byBodHRwczovL2dpdGh1Yi5jb20vbWF0dHlvcmsvZnV6enlcbmNsYXNzIFRyaWJ1dGVTZWFyY2gge1xuICAgIGNvbnN0cnVjdG9yKHRyaWJ1dGUpIHtcbiAgICAgICAgdGhpcy50cmlidXRlID0gdHJpYnV0ZTtcbiAgICAgICAgdGhpcy50cmlidXRlLnNlYXJjaCA9IHRoaXM7XG4gICAgfVxuXG4gICAgc2ltcGxlRmlsdGVyKHBhdHRlcm4sIGFycmF5KSB7XG4gICAgICAgIHJldHVybiBhcnJheS5maWx0ZXIoc3RyaW5nID0+IHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLnRlc3QocGF0dGVybiwgc3RyaW5nKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGVzdChwYXR0ZXJuLCBzdHJpbmcpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubWF0Y2gocGF0dGVybiwgc3RyaW5nKSAhPT0gbnVsbDtcbiAgICB9XG5cbiAgICBtYXRjaChwYXR0ZXJuLCBzdHJpbmcsIG9wdHMpIHtcbiAgICAgICAgb3B0cyA9IG9wdHMgfHwge307XG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZVxuICAgICAgICBsZXQgcGF0dGVybklkeCA9IDAsXG4gICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmVcbiAgICAgICAgICAgIHJlc3VsdCA9IFtdLFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICBsZW4gPSBzdHJpbmcubGVuZ3RoLFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICB0b3RhbFNjb3JlID0gMCxcbiAgICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZVxuICAgICAgICAgICAgY3VyclNjb3JlID0gMCxcbiAgICAgICAgICAgIHByZSA9IG9wdHMucHJlIHx8IFwiXCIsXG4gICAgICAgICAgICBwb3N0ID0gb3B0cy5wb3N0IHx8IFwiXCIsXG4gICAgICAgICAgICBjb21wYXJlU3RyaW5nID0gKG9wdHMuY2FzZVNlbnNpdGl2ZSAmJiBzdHJpbmcpIHx8IHN0cmluZy50b0xvd2VyQ2FzZSgpLFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICAgICAgICBjaCxcbiAgICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZVxuICAgICAgICAgICAgY29tcGFyZUNoYXI7XG5cbiAgICAgICAgcGF0dGVybiA9IChvcHRzLmNhc2VTZW5zaXRpdmUgJiYgcGF0dGVybikgfHwgcGF0dGVybi50b0xvd2VyQ2FzZSgpO1xuXG4gICAgICAgIGxldCBwYXR0ZXJuQ2FjaGUgPSB0aGlzLnRyYXZlcnNlKGNvbXBhcmVTdHJpbmcsIHBhdHRlcm4sIDAsIDAsIFtdKTtcbiAgICAgICAgaWYgKCFwYXR0ZXJuQ2FjaGUpIHtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlbmRlcmVkOiB0aGlzLnJlbmRlcihzdHJpbmcsIHBhdHRlcm5DYWNoZS5jYWNoZSwgcHJlLCBwb3N0KSxcbiAgICAgICAgICAgIHNjb3JlOiBwYXR0ZXJuQ2FjaGUuc2NvcmUsXG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgdHJhdmVyc2Uoc3RyaW5nLCBwYXR0ZXJuLCBzdHJpbmdJbmRleCwgcGF0dGVybkluZGV4LCBwYXR0ZXJuQ2FjaGUpIHtcbiAgICAgICAgLy8gaWYgdGhlIHBhdHRlcm4gc2VhcmNoIGF0IGVuZFxuICAgICAgICBpZiAocGF0dGVybi5sZW5ndGggPT09IHBhdHRlcm5JbmRleCkge1xuICAgICAgICAgICAgLy8gY2FsY3VsYXRlIHNjb3JlIGFuZCBjb3B5IHRoZSBjYWNoZSBjb250YWluaW5nIHRoZSBpbmRpY2VzIHdoZXJlIGl0J3MgZm91bmRcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgc2NvcmU6IHRoaXMuY2FsY3VsYXRlU2NvcmUocGF0dGVybkNhY2hlKSxcbiAgICAgICAgICAgICAgICBjYWNoZTogcGF0dGVybkNhY2hlLnNsaWNlKCksXG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gaWYgc3RyaW5nIGF0IGVuZCBvciByZW1haW5pbmcgcGF0dGVybiA+IHJlbWFpbmluZyBzdHJpbmdcbiAgICAgICAgaWYgKHN0cmluZy5sZW5ndGggPT09IHN0cmluZ0luZGV4IHx8IHBhdHRlcm4ubGVuZ3RoIC0gcGF0dGVybkluZGV4ID4gc3RyaW5nLmxlbmd0aCAtIHN0cmluZ0luZGV4KSB7XG4gICAgICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IGMgPSBwYXR0ZXJuW3BhdHRlcm5JbmRleF07XG4gICAgICAgIGxldCBpbmRleCA9IHN0cmluZy5pbmRleE9mKGMsIHN0cmluZ0luZGV4KTtcbiAgICAgICAgbGV0IGJlc3QsIHRlbXA7XG5cbiAgICAgICAgd2hpbGUgKGluZGV4ID4gLTEpIHtcbiAgICAgICAgICAgIHBhdHRlcm5DYWNoZS5wdXNoKGluZGV4KTtcbiAgICAgICAgICAgIHRlbXAgPSB0aGlzLnRyYXZlcnNlKHN0cmluZywgcGF0dGVybiwgaW5kZXggKyAxLCBwYXR0ZXJuSW5kZXggKyAxLCBwYXR0ZXJuQ2FjaGUpO1xuICAgICAgICAgICAgcGF0dGVybkNhY2hlLnBvcCgpO1xuXG4gICAgICAgICAgICAvLyBpZiBkb3duc3RyZWFtIHRyYXZlcnNhbCBmYWlsZWQsIHJldHVybiBiZXN0IGFuc3dlciBzbyBmYXJcbiAgICAgICAgICAgIGlmICghdGVtcCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBiZXN0O1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoIWJlc3QgfHwgYmVzdC5zY29yZSA8IHRlbXAuc2NvcmUpIHtcbiAgICAgICAgICAgICAgICBiZXN0ID0gdGVtcDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaW5kZXggPSBzdHJpbmcuaW5kZXhPZihjLCBpbmRleCArIDEpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGJlc3Q7XG4gICAgfVxuXG4gICAgY2FsY3VsYXRlU2NvcmUocGF0dGVybkNhY2hlKSB7XG4gICAgICAgIGxldCBzY29yZSA9IDA7XG4gICAgICAgIGxldCB0ZW1wID0gMTtcblxuICAgICAgICBwYXR0ZXJuQ2FjaGUuZm9yRWFjaCgoaW5kZXgsIGkpID0+IHtcbiAgICAgICAgICAgIGlmIChpID4gMCkge1xuICAgICAgICAgICAgICAgIGlmIChwYXR0ZXJuQ2FjaGVbaSAtIDFdICsgMSA9PT0gaW5kZXgpIHtcbiAgICAgICAgICAgICAgICAgICAgdGVtcCArPSB0ZW1wICsgMTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0ZW1wID0gMTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHNjb3JlICs9IHRlbXA7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBzY29yZTtcbiAgICB9XG5cbiAgICByZW5kZXIoc3RyaW5nLCBpbmRpY2VzLCBwcmUsIHBvc3QpIHtcbiAgICAgICAgdmFyIHJlbmRlcmVkID0gc3RyaW5nLnN1YnN0cmluZygwLCBpbmRpY2VzWzBdKTtcblxuICAgICAgICBpbmRpY2VzLmZvckVhY2goKGluZGV4LCBpKSA9PiB7XG4gICAgICAgICAgICByZW5kZXJlZCArPVxuICAgICAgICAgICAgICAgIHByZSArXG4gICAgICAgICAgICAgICAgc3RyaW5nW2luZGV4XSArXG4gICAgICAgICAgICAgICAgcG9zdCArXG4gICAgICAgICAgICAgICAgc3RyaW5nLnN1YnN0cmluZyhpbmRleCArIDEsIGluZGljZXNbaSArIDFdID8gaW5kaWNlc1tpICsgMV0gOiBzdHJpbmcubGVuZ3RoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHJlbmRlcmVkO1xuICAgIH1cblxuICAgIGZpbHRlcihwYXR0ZXJuLCBhcnIsIG9wdHMpIHtcbiAgICAgICAgb3B0cyA9IG9wdHMgfHwge307XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICBhcnJcbiAgICAgICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmVcbiAgICAgICAgICAgICAgICAucmVkdWNlKChwcmV2LCBlbGVtZW50LCBpZHgsIGFycikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBsZXQgc3RyID0gZWxlbWVudDtcblxuICAgICAgICAgICAgICAgICAgICBpZiAob3B0cy5leHRyYWN0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzdHIgPSBvcHRzLmV4dHJhY3QoZWxlbWVudCk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICghc3RyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gdGFrZSBjYXJlIG9mIHVuZGVmaW5lZHMgLyBudWxscyAvIGV0Yy5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHIgPSBcIlwiO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgbGV0IHJlbmRlcmVkID0gdGhpcy5tYXRjaChwYXR0ZXJuLCBzdHIsIG9wdHMpO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmIChyZW5kZXJlZCAhPSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBwcmV2W3ByZXYubGVuZ3RoXSA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJpbmc6IHJlbmRlcmVkLnJlbmRlcmVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNjb3JlOiByZW5kZXJlZC5zY29yZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmRleDogaWR4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9yaWdpbmFsOiBlbGVtZW50LFxuICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBwcmV2O1xuICAgICAgICAgICAgICAgIH0sIFtdKVxuXG4gICAgICAgICAgICAgICAgLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGNvbXBhcmUgPSBiLnNjb3JlIC0gYS5zY29yZTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGNvbXBhcmUpIHJldHVybiBjb21wYXJlO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gYS5pbmRleCAtIGIuaW5kZXg7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgKTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IFRyaWJ1dGVTZWFyY2g7XG4iLCIvKipcbiAqIFRyaWJ1dGUuanNcbiAqIE5hdGl2ZSBFUzYgSmF2YVNjcmlwdCBAbWVudGlvbiBQbHVnaW5cbiAqKi9cblxuaW1wb3J0IFRyaWJ1dGUgZnJvbSBcIi4vVHJpYnV0ZVwiO1xuXG5leHBvcnQgZGVmYXVsdCBUcmlidXRlO1xuIiwiaWYgKCFBcnJheS5wcm90b3R5cGUuZmluZCkge1xuICAgIEFycmF5LnByb3RvdHlwZS5maW5kID0gZnVuY3Rpb24ocHJlZGljYXRlKSB7XG4gICAgICAgIGlmICh0aGlzID09PSBudWxsKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiQXJyYXkucHJvdG90eXBlLmZpbmQgY2FsbGVkIG9uIG51bGwgb3IgdW5kZWZpbmVkXCIpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2YgcHJlZGljYXRlICE9PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJwcmVkaWNhdGUgbXVzdCBiZSBhIGZ1bmN0aW9uXCIpO1xuICAgICAgICB9XG4gICAgICAgIHZhciBsaXN0ID0gT2JqZWN0KHRoaXMpO1xuICAgICAgICB2YXIgbGVuZ3RoID0gbGlzdC5sZW5ndGggPj4+IDA7XG4gICAgICAgIHZhciB0aGlzQXJnID0gYXJndW1lbnRzWzFdO1xuICAgICAgICB2YXIgdmFsdWU7XG5cbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgdmFsdWUgPSBsaXN0W2ldO1xuICAgICAgICAgICAgaWYgKHByZWRpY2F0ZS5jYWxsKHRoaXNBcmcsIHZhbHVlLCBpLCBsaXN0KSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH07XG59XG5cbmlmICh3aW5kb3cgJiYgdHlwZW9mIHdpbmRvdy5DdXN0b21FdmVudCAhPT0gXCJmdW5jdGlvblwiKSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgZnVuY3Rpb24gQ3VzdG9tRXZlbnQoZXZlbnQsIHBhcmFtcykge1xuICAgICAgICBwYXJhbXMgPSBwYXJhbXMgfHwge1xuICAgICAgICAgICAgYnViYmxlczogZmFsc2UsXG4gICAgICAgICAgICBjYW5jZWxhYmxlOiBmYWxzZSxcbiAgICAgICAgICAgIGRldGFpbDogdW5kZWZpbmVkLFxuICAgICAgICB9O1xuICAgICAgICB2YXIgZXZ0ID0gZG9jdW1lbnQuY3JlYXRlRXZlbnQoXCJDdXN0b21FdmVudFwiKTtcbiAgICAgICAgZXZ0LmluaXRDdXN0b21FdmVudChldmVudCwgcGFyYW1zLmJ1YmJsZXMsIHBhcmFtcy5jYW5jZWxhYmxlLCBwYXJhbXMuZGV0YWlsKTtcbiAgICAgICAgcmV0dXJuIGV2dDtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIHdpbmRvdy5FdmVudCAhPT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICBDdXN0b21FdmVudC5wcm90b3R5cGUgPSB3aW5kb3cuRXZlbnQucHJvdG90eXBlO1xuICAgIH1cblxuICAgIHdpbmRvdy5DdXN0b21FdmVudCA9IEN1c3RvbUV2ZW50O1xufVxuIl19
