export default function OpenDesignLayout() {
    return (

        <s-page>
            <s-app-window id="app-window" src="./designLayout"></s-app-window>

            <s-button command="--show" commandFor="app-window">Open App Window</s-button>
            <s-button command="--hide" commandFor="app-window">Close App Window</s-button>
        </s-page>
    );
}