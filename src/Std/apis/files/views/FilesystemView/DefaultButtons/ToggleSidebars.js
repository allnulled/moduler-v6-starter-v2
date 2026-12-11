{
  condition: function (fsview) {
    return true;
  },
  icon: "wrench", // otros posibles: "panel-left",
  class: "selected",
  click: ({ event }) => {
    const isShowingNow = this.$refs.right.$el.classList.contains("not_shown");
    event.currentTarget.classList[isShowingNow ? "add" : "remove"]("selected");
    const fsv = Std.classes.Domer.findFirstParentWhere(it => it.matches(".FilesystemView.View"), event.currentTarget).__vue__;
    fsv.toggleSidePanels(isShowingNow);
  },
}