type ButtonProps = {
    content: String;
    icon: String;
}

export default function Button({ content, icon }: ButtonProps) {

    return (
        <button>
            <svg>
                {icon}
            </svg>
            {content}
        </button>
    )
}