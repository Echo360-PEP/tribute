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